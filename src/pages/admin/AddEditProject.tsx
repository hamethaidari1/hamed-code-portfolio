import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  Save, 
  X, 
  Upload, 
  Image as ImageIcon, 
  Github, 
  Globe, 
  Star, 
  CheckCircle2, 
  Circle,
  Plus,
  Terminal,
  AlertCircle,
  DollarSign
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { projectsAPI, uploadAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const AddEditProject: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const isEdit = !!id;
  const fileInputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const [formData, setFormData] = useState({
    title: '',
    short_description: '',
    description: '',
    category: 'web',
    tech_stack: [] as string[],
    image_url: '',
    images: [] as string[],
    github_url: '',
    live_url: '',
    featured: false,
    status: 'published' as 'published' | 'draft'
  });

  const [isForSale, setIsForSale] = useState(false);
  const [saleType, setSaleType] = useState('free');
  const [price, setPrice] = useState('');

  const [techInput, setTechInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [dragActiveIndex, setDragActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isEdit) {
      fetchProject();
    }
  }, [id]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const response = await projectsAPI.getById(id!);
      const project = response.project;
      
      if (!project) {
        throw new Error('Project not found');
      }

      setFormData({
        title: project.title,
        short_description: project.short_description || '',
        description: project.description,
        category: project.category,
        tech_stack: project.tech_stack || [],
        image_url: project.image_url || '',
        images: project.images || [],
        github_url: project.github_url || '',
        live_url: project.live_url || '',
        featured: project.featured || false,
        status: project.status || 'published'
      });
      setIsForSale(project.is_for_sale || false);
      setSaleType(project.sale_type || 'free');
      setPrice(project.price?.toString() || '');
    } catch (error) {
      toast.error('Failed to fetch project details');
      navigate('/admin/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTechKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ',') && techInput.trim()) {
      e.preventDefault();
      const value = techInput.trim().replace(/,$/, '');
      if (value && !formData.tech_stack.includes(value)) {
        setFormData(prev => ({
          ...prev,
          tech_stack: [...prev.tech_stack, value]
        }));
      }
      setTechInput('');
    }
  };

  const removeTech = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      tech_stack: prev.tech_stack.filter(t => t !== tech)
    }));
  };

  const handleFileUpload = async (file: File, index: number) => {
    try {
      setUploadingIndex(index);
      const result = await uploadAPI.uploadImage(file);
      const newImages = [...formData.images];
      newImages[index] = result.url;
      
      setFormData(prev => {
        const updated = { ...prev, images: newImages };
        if (index === 0) updated.image_url = result.url; // Set cover image if it's the first one
        return updated;
      });
      toast.success('Image uploaded successfully');
    } catch (error: any) {
      toast.error(error.message || 'Upload failed');
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleImageUrlChange = (val: string, index: number) => {
    const newImages = [...formData.images];
    newImages[index] = val;
    setFormData(prev => {
      const updated = { ...prev, images: newImages };
      if (index === 0) updated.image_url = val;
      return updated;
    });
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData(prev => {
      const updated = { ...prev, images: newImages };
      if (index === 0) updated.image_url = newImages[0] || '';
      return updated;
    });
  };

  const handleDrag = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActiveIndex(index);
    } else if (e.type === "dragleave") {
      setDragActiveIndex(null);
    }
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActiveIndex(null);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0], index);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title) return toast.error('Title is required');
    if (!formData.description) return toast.error('Description is required');
    if (!formData.category) return toast.error('Category is required');
    if (formData.tech_stack.length === 0) return toast.error('At least one tech tag is required');

    const submitData = {
      ...formData,
      is_for_sale: isForSale,
      sale_type: saleType,
      price: saleType === 'paid' ? parseFloat(price) || 0 : 0
    };

    console.log('Submitting project data:', submitData);

    try {
      setLoading(true);
      if (isEdit) {
        await projectsAPI.update(id!, submitData);
        toast.success('Project updated successfully');
      } else {
        await projectsAPI.create(submitData);
        toast.success('Project created successfully');
      }
      navigate('/admin/projects', { state: { refresh: true } });
    } catch (error: any) {
      console.error('Submit error:', error);
      toast.error(error.message || (isEdit ? 'Failed to update project' : 'Failed to create project'));
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return <div className="animate-pulse space-y-8">
      <div className="h-10 w-48 bg-white/5 rounded-xl" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="h-96 bg-white/5 rounded-2xl" />
        <div className="h-96 bg-white/5 rounded-2xl" />
      </div>
    </div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Link 
          to="/admin/projects"
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors px-4 py-2 rounded-xl hover:bg-white/5"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/admin/projects')}
            className="px-6 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-all font-bold"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading || uploadingIndex !== null}
            className="flex items-center gap-2 bg-primary text-black px-8 py-2.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all disabled:opacity-50"
          >
            <Save size={18} />
            {isEdit ? 'Save Changes' : 'Create Project'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-[#0a0f1e] border border-white/5 p-8 rounded-2xl space-y-6">
            <h3 className="text-xl font-bold border-b border-white/5 pb-4">General Information</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Project Title *</label>
                <input 
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Secure Cloud Gateway"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white/60">Short Description *</label>
                  <span className={`text-[10px] ${formData.short_description.length > 300 ? 'text-red-500' : 'text-white/30'}`}>
                    {formData.short_description.length}/300
                  </span>
                </div>
                <textarea 
                  name="short_description"
                  value={formData.short_description}
                  onChange={handleInputChange}
                  rows={2}
                  maxLength={300}
                  placeholder="A brief overview for cards and lists..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Full Description (Markdown Supported) *</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={8}
                  placeholder="Detailed project breakdown, challenges, solutions..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 font-mono text-sm focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
          </section>

          <section className="bg-[#0a0f1e] border border-white/5 p-8 rounded-2xl space-y-6">
            <h3 className="text-xl font-bold border-b border-white/5 pb-4">Project Gallery (Up to 4 images)</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="space-y-3">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center justify-between">
                    <span>{idx === 0 ? 'Cover Image' : `Gallery Image ${idx + 1}`}</span>
                    {formData.images[idx] && (
                      <button onClick={() => removeImage(idx)} className="text-red-400 hover:text-red-300">
                        <X size={14} />
                      </button>
                    )}
                  </label>
                  
                  <div 
                    className={`
                      relative aspect-video border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 transition-all overflow-hidden
                      ${dragActiveIndex === idx ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-white/20 bg-white/[0.02]'}
                    `}
                    onDragEnter={(e) => handleDrag(e, idx)}
                    onDragLeave={(e) => handleDrag(e, idx)}
                    onDragOver={(e) => handleDrag(e, idx)}
                    onDrop={(e) => handleDrop(e, idx)}
                  >
                    {formData.images[idx] ? (
                      <img 
                        src={formData.images[idx].startsWith('http') ? formData.images[idx] : `${import.meta.env.VITE_API_URL}${formData.images[idx]}`} 
                        className="w-full h-full object-cover" 
                        alt={`Preview ${idx}`} 
                      />
                    ) : uploadingIndex === idx ? (
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <span className="text-[10px] font-bold">Uploading...</span>
                      </div>
                    ) : (
                      <>
                        <Upload size={20} className="text-white/20" />
                        <span className="text-[10px] text-white/40">Drop or Click</span>
                        <input 
                          type="file" 
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], idx)}
                          accept="image/*"
                        />
                      </>
                    )}
                  </div>

                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input 
                      value={formData.images[idx] || ''}
                      onChange={(e) => handleImageUrlChange(e.target.value, idx)}
                      placeholder="Paste Image URL..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-3 text-xs focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <label className="text-sm font-medium text-white/60">Tech Stack *</label>
              <div className="flex flex-wrap gap-2 p-4 bg-white/5 border border-white/10 rounded-xl">
                {formData.tech_stack.map(tech => (
                  <span key={tech} className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-lg group">
                    {tech}
                    <button onClick={() => removeTech(tech)} className="hover:text-white transition-colors">
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <div className="flex-1 min-w-[120px]">
                  <input 
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={handleTechKeyDown}
                    placeholder="Add tech..."
                    className="w-full bg-transparent border-none focus:outline-none text-sm py-1"
                  />
                </div>
              </div>
              <p className="text-[10px] text-white/30 flex items-center gap-1.5">
                <Terminal size={12} />
                Type and press Enter or comma to add technologies.
              </p>
            </div>
          </section>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <section className="bg-[#0a0f1e] border border-white/5 p-8 rounded-2xl space-y-6">
            <h3 className="text-xl font-bold border-b border-white/5 pb-4">Publishing</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Category *</label>
                <select 
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-primary/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="web">Web Development</option>
                  <option value="security">Cybersecurity</option>
                  <option value="mobile">Mobile App</option>
                  <option value="ios">iOS Development</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-white/60">Status</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setFormData(prev => ({ ...prev, status: 'published' }))}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${
                      formData.status === 'published' 
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' 
                        : 'border-white/10 text-white/40 hover:bg-white/5'
                    }`}
                  >
                    {formData.status === 'published' ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    <span className="text-sm font-bold">Published</span>
                  </button>
                  <button 
                    onClick={() => setFormData(prev => ({ ...prev, status: 'draft' }))}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${
                      formData.status === 'draft' 
                        ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' 
                        : 'border-white/10 text-white/40 hover:bg-white/5'
                    }`}
                  >
                    {formData.status === 'draft' ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    <span className="text-sm font-bold">Draft</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <Star className={formData.featured ? 'text-yellow-500' : 'text-white/20'} size={20} fill={formData.featured ? 'currentColor' : 'none'} />
                  <div>
                    <p className="text-sm font-bold">Featured</p>
                    <p className="text-[10px] text-white/40">Show on homepage</p>
                  </div>
                </div>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, featured: !prev.featured }))}
                  className={`w-12 h-6 rounded-full transition-all relative ${formData.featured ? 'bg-primary' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${formData.featured ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </section>

          {/* Pricing & Sales Section */}
          <div style={{
            background: 'rgba(139,92,246,0.05)',
            border: '1px solid rgba(139,92,246,0.15)',
            borderRadius: '12px',
            padding: '24px',
            marginTop: '24px'
          }}>
            <h3 style={{ color: '#a78bfa', marginBottom: '20px' }}>
              $ Pricing & Sales
            </h3>

            {/* For Sale Toggle */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(139,92,246,0.08)',
              border: '1px solid rgba(139,92,246,0.15)',
              borderRadius: '10px',
              padding: '16px',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px',
                  background: 'rgba(139,92,246,0.2)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px'
                }}>$</div>
                <div>
                  <p style={{ fontWeight: '600', color: 'white', margin: 0 }}>
                    For Sale
                  </p>
                  <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>
                    Is this project available for purchase?
                  </p>
                </div>
              </div>
              
              {/* Toggle Switch */}
              <div 
                onClick={() => setIsForSale(!isForSale)}
                style={{
                  width: '52px', height: '28px',
                  background: isForSale ? '#7C3AED' : '#374151',
                  borderRadius: '14px',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'background 0.2s'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '2px',
                  left: isForSale ? '26px' : '2px',
                  width: '24px', height: '24px',
                  background: 'white',
                  borderRadius: '50%',
                  transition: 'left 0.2s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }} />
              </div>
            </div>

            {/* Sale Type - only show when For Sale is ON */}
            {isForSale && (
              <>
                <p style={{ color: '#94a3b8', marginBottom: '12px', fontSize: '14px' }}>
                  Sale Type
                </p>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: '12px',
                  marginBottom: '20px'
                }}>
                  {/* FREE */}
                  <div 
                    onClick={() => setSaleType('free')}
                    style={{
                      background: saleType === 'free' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.03)',
                      border: saleType === 'free' ? '2px solid #22c55e' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '10px',
                      padding: '16px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ fontSize: '24px', marginBottom: '6px' }}>🆓</div>
                    <p style={{
                      color: saleType === 'free' ? '#22c55e' : '#94a3b8',
                      fontWeight: '600',
                      margin: 0,
                      fontSize: '14px'
                    }}>Free</p>
                    <p style={{
                      color: '#64748b',
                      fontSize: '11px',
                      margin: '4px 0 0'
                    }}>No charge</p>
                  </div>

                  {/* PAID */}
                  <div 
                    onClick={() => setSaleType('paid')}
                    style={{
                      background: saleType === 'paid' ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.03)',
                      border: saleType === 'paid' ? '2px solid #7C3AED' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '10px',
                      padding: '16px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ fontSize: '24px', marginBottom: '6px' }}>💰</div>
                    <p style={{
                      color: saleType === 'paid' ? '#a78bfa' : '#94a3b8',
                      fontWeight: '600',
                      margin: 0,
                      fontSize: '14px'
                    }}>Paid</p>
                    <p style={{
                      color: '#64748b',
                      fontSize: '11px',
                      margin: '4px 0 0'
                    }}>Set a price</p>
                  </div>

                  {/* CONTACT ME */}
                  <div 
                    onClick={() => setSaleType('contact')}
                    style={{
                      background: saleType === 'contact' ? 'rgba(251,191,36,0.15)' : 'rgba(255,255,255,0.03)',
                      border: saleType === 'contact' ? '2px solid #fbbf24' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '10px',
                      padding: '16px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ fontSize: '24px', marginBottom: '6px' }}>💬</div>
                    <p style={{
                      color: saleType === 'contact' ? '#fbbf24' : '#94a3b8',
                      fontWeight: '600',
                      margin: 0,
                      fontSize: '14px'
                    }}>Contact Me</p>
                    <p style={{
                      color: '#64748b',
                      fontSize: '11px',
                      margin: '4px 0 0'
                    }}>Custom price</p>
                  </div>
                </div>

                {/* Price Input - only for PAID */}
                {saleType === 'paid' && (
                  <div>
                    <p style={{ color: '#94a3b8', marginBottom: '8px', fontSize: '14px' }}>
                      Price (USD)
                    </p>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(139,92,246,0.3)',
                      borderRadius: '8px',
                      overflow: 'hidden'
                    }}>
                      <span style={{
                        padding: '12px 16px',
                        color: '#a78bfa',
                        fontSize: '18px',
                        fontWeight: '700',
                        borderRight: '1px solid rgba(139,92,246,0.2)'
                      }}>$</span>
                      <input 
                        type="number"
                        min="0.99"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="29.99"
                        style={{
                          flex: 1,
                          background: 'transparent',
                          border: 'none',
                          outline: 'none',
                          color: 'white',
                          fontSize: '18px',
                          padding: '12px 16px',
                          fontWeight: '600'
                        }}
                      />
                      <span style={{
                        padding: '12px 16px',
                        color: '#64748b',
                        fontSize: '13px'
                      }}>USD</span>
                    </div>
                    <p style={{
                      color: '#64748b',
                      fontSize: '12px',
                      marginTop: '6px'
                    }}>
                      * Buyers will be redirected to PayPal
                    </p>
                  </div>
                )}

                {saleType === 'contact' && (
                  <div style={{
                    background: 'rgba(251,191,36,0.08)',
                    border: '1px solid rgba(251,191,36,0.2)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '13px',
                    color: '#fbbf24'
                  }}>
                    💬 Buyers will see a "Contact Me" button and can reach you via your contact form.
                  </div>
                )}

                {saleType === 'free' && (
                  <div style={{
                    background: 'rgba(34,197,94,0.08)',
                    border: '1px solid rgba(34,197,94,0.2)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    fontSize: '13px',
                    color: '#22c55e'
                  }}>
                    🆓 This project will be available for free download.
                  </div>
                )}
              </>
            )}
          </div>

          <section className="bg-[#0a0f1e] border border-white/5 p-8 rounded-2xl space-y-6">
            <h3 className="text-xl font-bold border-b border-white/5 pb-4">External Links</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 flex items-center gap-2">
                  <Github size={14} /> GitHub Repository
                </label>
                <input 
                  name="github_url"
                  value={formData.github_url}
                  onChange={handleInputChange}
                  placeholder="https://github.com/user/repo"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60 flex items-center gap-2">
                  <Globe size={14} /> Live Demo
                </label>
                <input 
                  name="live_url"
                  value={formData.live_url}
                  onChange={handleInputChange}
                  placeholder="https://project.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>
          </section>

          {isEdit && (
            <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl">
              <div className="flex items-start gap-4">
                <AlertCircle className="text-red-500 shrink-0" size={20} />
                <div className="space-y-2">
                  <p className="text-sm font-bold text-red-500">Danger Zone</p>
                  <p className="text-xs text-white/40">Deleting this project is permanent and cannot be undone.</p>
                  <button 
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this project?')) {
                        projectsAPI.delete(id!, token!).then(() => {
                          toast.success('Project deleted');
                          navigate('/admin/projects');
                        });
                      }
                    }}
                    className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors"
                  >
                    Delete Project Permanently
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddEditProject;
