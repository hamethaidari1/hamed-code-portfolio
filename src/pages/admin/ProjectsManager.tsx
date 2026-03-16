import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Star, 
  ExternalLink, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  X,
  AlertCircle,
  DollarSign
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { projectsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const ProjectsManager: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [projectToDelete, setProjectToDelete] = useState<any | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchProjects();
  }, [token, location.state?.refresh]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await projectsAPI.getAll({ status: 'all' });
      setProjects(data.projects || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast.error('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;
    
    try {
      setIsDeleting(true);
      await projectsAPI.delete(projectToDelete.id);
      toast.success('Project deleted successfully');
      setProjects(prev => prev.filter(p => p.id !== projectToDelete.id));
      setProjectToDelete(null);
    } catch (error) {
      toast.error('Failed to delete project');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteClick = (project: any) => {
    setProjectToDelete(project);
  };

  const handleEdit = (id: string) => {
    navigate(`/admin/projects/edit/${id}`);
  };

  const handleToggleFeatured = async (id: string, currentFeatured: boolean) => {
    try {
      await projectsAPI.toggleFeature(id, !currentFeatured);
      toast.success(currentFeatured ? 'Removed from featured' : 'Added to featured');
      setProjects(projects.map(p => p.id === id ? { ...p, featured: !currentFeatured } : p));
    } catch (error) {
      toast.error('Failed to update featured status');
    }
  };

  const handleToggleStatus = async (project: any) => {
    try {
      const newStatus = project.status === 'published' ? 'draft' : 'published';
      await projectsAPI.update(project.id, { ...project, status: newStatus });
      toast.success(`Project ${newStatus === 'published' ? 'published' : 'moved to drafts'}`);
      setProjects(projects.map(p => p.id === project.id ? { ...p, status: newStatus } : p));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.short_description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  const getCategoryColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'security': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'web': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'mobile': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'ios': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Projects</h1>
          <p className="text-white/40 text-sm">Manage your portfolio projects and visibility.</p>
        </div>
        <Link 
          to="/admin/projects/new"
          className="flex items-center gap-2 bg-primary text-black px-6 py-2.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all self-start"
        >
          <Plus size={18} />
          Add New Project
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#0a0f1e] border border-white/5 p-4 rounded-2xl flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
          <input 
            type="text" 
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
        <div className="flex gap-4">
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors"
          >
            <option value="all">All Categories</option>
            <option value="web">Web</option>
            <option value="security">Security</option>
            <option value="mobile">Mobile</option>
            <option value="ios">iOS</option>
          </select>
          <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-[#0a0f1e] border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-xs font-bold uppercase tracking-widest text-white/40">
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Project Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Featured</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  [1,2,3].map(i => (
                    <tr key={i} className="animate-pulse">
                      <td colSpan={6} className="px-6 py-8 h-20 bg-white/5" />
                    </tr>
                  ))
                ) : currentProjects.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-white/40">
                      No projects found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  currentProjects.map((project) => (
                    <motion.tr 
                      key={project.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="group hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
                          {(project.image_url || project.images?.[0]) ? (
                            <img 
                              src={(project.image_url || project.images?.[0]).startsWith('http') ? (project.image_url || project.images?.[0]) : `${import.meta.env.VITE_API_URL}${project.image_url || project.images?.[0]}`} 
                              alt={project.title} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <FolderKanban size={20} className="text-white/20" />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-sm mb-0.5">{project.title}</span>
                          <span className="text-xs text-white/40 line-clamp-1">{project.short_description}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getCategoryColor(project.category)}`}>
                          {project.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handleToggleStatus(project)}
                          className={`flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
                            project.status === 'published' 
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                              : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                          }`}
                        >
                          {project.status === 'published' ? <Eye size={14} /> : <EyeOff size={14} />}
                          {project.status === 'published' ? 'Published' : 'Draft'}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {project.is_for_sale ? (
                            <span className="text-sm font-mono text-green-400 flex items-center gap-1">
                              <DollarSign size={12} />
                              {project.price}
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-white/40 uppercase tracking-wider">Free</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handleToggleFeatured(project.id, project.featured)}
                          className={`p-2 rounded-lg transition-all ${
                            project.featured 
                              ? 'text-yellow-500 bg-yellow-500/10 border border-yellow-500/20' 
                              : 'text-white/20 hover:text-white/40'
                          }`}
                        >
                          <Star size={18} fill={project.featured ? 'currentColor' : 'none'} />
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => handleEdit(project.id)}
                            className="p-2 text-white/40 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                            title="Edit"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteClick(project)}
                            className="p-2 text-white/40 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
            <p className="text-xs text-white/40">
              Showing <span className="text-white font-bold">{indexOfFirstItem + 1}</span> to <span className="text-white font-bold">{Math.min(indexOfLastItem, filteredProjects.length)}</span> of <span className="text-white font-bold">{filteredProjects.length}</span> results
            </p>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 bg-white/5 border border-white/10 rounded-lg disabled:opacity-30 hover:bg-white/10 transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                    currentPage === i + 1 ? 'bg-primary text-black' : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 bg-white/5 border border-white/10 rounded-lg disabled:opacity-30 hover:bg-white/10 transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {projectToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0a0f1e] border border-red-500/20 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl shadow-red-500/10"
            >
              <div className="p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20">
                  <Trash2 className="text-red-500" size={32} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Delete Project</h3>
                  <p className="text-white/60">
                    Are you sure you want to delete <span className="text-white font-bold">"{projectToDelete.title}"</span>? 
                    This action cannot be undone.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setProjectToDelete(null)}
                    disabled={isDeleting}
                    className="flex-1 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all font-bold disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={confirmDelete}
                    disabled={isDeleting}
                    className="flex-1 bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isDeleting ? (
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Trash2 size={18} />
                        Delete Project
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsManager;
