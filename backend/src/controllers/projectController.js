const db = require('../config/database');

// GET /api/projects
const getProjects = async (req, res) => {
  console.log('=== GET /api/projects called ===');
  console.log('User:', req.user ? { id: req.user.id, role: req.user.role } : 'Public');
  try {
    const { featured, status } = req.query;
    let query = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (featured === 'true') {
      params.push(true);
      query += ` AND featured = $${params.length}`;
    }

    // If admin, show all projects by default. If not admin, only show published.
    if (!req.user || req.user.role !== 'admin') {
      params.push('published');
      query += ` AND status = $${params.length}`;
    } else if (status && status !== 'all') {
      params.push(status);
      query += ` AND status = $${params.length}`;
    }

    query += ' ORDER BY created_at DESC';

    const result = await db.query(query, params);
    console.log('✅ Projects count:', result.rows.length);
    res.json({ projects: result.rows });
  } catch (error) {
    console.error('❌ Error fetching projects:', error.message);
    res.status(500).json({ error: 'Server error fetching projects' });
  }
};

// GET /api/projects/:id
const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM projects WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const project = result.rows[0];
    
    // Non-admins can only view published projects
    if (project.status !== 'published' && (!req.user || req.user.role !== 'admin')) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error fetching project' });
  }
};

// POST /api/projects
const createProject = async (req, res) => {
  console.log('=== POST /api/projects called ===');
  console.log('User:', req.user ? { id: req.user.id, role: req.user.role } : 'None');
  console.log('Body:', req.body);
  try {
    const {
      title,
      description,
      short_description,
      category,
      tech_stack,
      image_url,
      images,
      github_url,
      live_url,
      featured,
      status,
      is_for_sale,
      sale_type,
      price
    } = req.body;

    const query = `
      INSERT INTO projects 
      (title, description, short_description, category, tech_stack, image_url, images, github_url, live_url, featured, status, is_for_sale, sale_type, price)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING *
    `;
    const params = [
      title,
      description,
      short_description,
      category,
      tech_stack || [],
      image_url || (images && images[0]) || '',
      images || [],
      github_url || '',
      live_url || '',
      featured || false,
      status || 'published',
      is_for_sale || false,
      sale_type || 'free',
      price || 0
    ];

    const result = await db.query(query, params);
    console.log('✅ Project saved:', result.rows[0]);
    res.status(201).json({ 
      project: result.rows[0],
      message: 'Project created successfully'
    });
  } catch (error) {
    console.error('❌ DB Error:', error.message);
    if (error.detail) console.error('Detail:', error.detail);
    res.status(500).json({ error: 'Server error creating project', detail: error.message });
  }
};

// PUT /api/projects/:id
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      short_description,
      category,
      tech_stack,
      image_url,
      images,
      github_url,
      live_url,
      featured,
      status,
      is_for_sale,
      sale_type,
      price
    } = req.body;

    const query = `
      UPDATE projects 
      SET 
        title = $1, 
        description = $2, 
        short_description = $3, 
        category = $4, 
        tech_stack = $5, 
        image_url = $6, 
        images = $7,
        github_url = $8, 
        live_url = $9, 
        featured = $10, 
        status = $11,
        is_for_sale = $12,
        sale_type = $13,
        price = $14,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $15
      RETURNING *
    `;
    const params = [
      title,
      description,
      short_description,
      category,
      tech_stack || [],
      image_url,
      images || [],
      github_url,
      live_url,
      featured,
      status,
      is_for_sale || false,
      sale_type || 'free',
      price || 0,
      id
    ];

    const result = await db.query(query, params);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ project: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error updating project' });
  }
};

// DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('DELETE FROM projects WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error deleting project' });
  }
};

// PATCH /api/projects/:id/feature
const toggleFeature = async (req, res) => {
  try {
    const { id } = req.params;
    const { featured } = req.body;
    
    const result = await db.query(
      'UPDATE projects SET featured = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [featured, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error toggling feature' });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  toggleFeature
};
