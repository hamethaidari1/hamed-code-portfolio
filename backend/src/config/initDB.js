const db = require('./database');

const initDB = async () => {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'user',
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS projects ( 
        id SERIAL PRIMARY KEY, 
        title VARCHAR(200) NOT NULL, 
        description TEXT NOT NULL, 
        short_description VARCHAR(300), 
        category VARCHAR(50) NOT NULL, 
        tech_stack TEXT[] NOT NULL, 
        image_url VARCHAR(500) DEFAULT '', 
        images TEXT[] DEFAULT '{}',
        github_url VARCHAR(500) DEFAULT '', 
        live_url VARCHAR(500) DEFAULT '', 
        featured BOOLEAN DEFAULT false, 
        status VARCHAR(20) DEFAULT 'published',
        price DECIMAL(10,2) DEFAULT 0,
        is_for_sale BOOLEAN DEFAULT false,
        sale_type VARCHAR(20) DEFAULT 'free',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
      );
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS orders ( 
        id SERIAL PRIMARY KEY, 
        user_id INTEGER REFERENCES users(id), 
        project_id INTEGER REFERENCES projects(id), 
        paypal_order_id VARCHAR(100), 
        paypal_payment_id VARCHAR(100), 
        amount DECIMAL(10,2) NOT NULL, 
        currency VARCHAR(10) DEFAULT 'USD', 
        status VARCHAR(20) DEFAULT 'pending', 
        type VARCHAR(20) DEFAULT 'one_time', 
        buyer_email VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
      ); 
    `);

    await db.query(`
      CREATE TABLE IF NOT EXISTS subscriptions ( 
        id SERIAL PRIMARY KEY, 
        user_id INTEGER REFERENCES users(id), 
        paypal_subscription_id VARCHAR(100), 
        plan_id VARCHAR(50), 
        plan_name VARCHAR(100), 
        amount DECIMAL(10,2), 
        status VARCHAR(20) DEFAULT 'active', 
        started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, 
        expires_at TIMESTAMP 
      ); 
    `);

    // Add columns if they don't exist (for existing tables) - SEPARATE QUERIES
    await db.query(`
      ALTER TABLE projects 
      ADD COLUMN IF NOT EXISTS price DECIMAL(10,2) DEFAULT 0
    `).catch(() => {});

    await db.query(`
      ALTER TABLE projects 
      ADD COLUMN IF NOT EXISTS is_for_sale BOOLEAN DEFAULT false
    `).catch(() => {});

    await db.query(`
      ALTER TABLE projects 
      ADD COLUMN IF NOT EXISTS sale_type VARCHAR(20) DEFAULT 'free'
    `).catch(() => {});

    await db.query(`
      ALTER TABLE projects 
      ADD COLUMN IF NOT EXISTS image_url VARCHAR(500) DEFAULT ''
    `).catch(() => {});

    await db.query(`
      ALTER TABLE projects 
      ADD COLUMN IF NOT EXISTS images TEXT[] DEFAULT '{}'
    `).catch(() => {});
      
    await db.query(`
      ALTER TABLE orders
      ADD COLUMN IF NOT EXISTS buyer_email VARCHAR(100)
    `).catch(() => {});

    // Check if projects exist, if not, insert sample data
    const projectsCount = await db.query('SELECT COUNT(*) FROM projects');
    if (parseInt(projectsCount.rows[0].count) === 0) {
      await db.query(`
        INSERT INTO projects  
        (title, description, short_description, category,  
         tech_stack, image_url, github_url, featured, is_for_sale, sale_type, price)  
        VALUES  
        ( 
          'Vulnerability Scanner', 
          'Automated network vulnerability assessment tool', 
          'Real-time vulnerability scanning with reporting', 
          'security', 
          ARRAY['Node.js', 'Python', 'React'], 
          'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800', 
          'https://github.com', 
          true,
          true,
          'paid',
          49.99
        ), 
        ( 
          'E-Commerce Secure Gate', 
          'Highly secure e-commerce platform', 
          'Full-stack e-commerce with payment integration', 
          'web', 
          ARRAY['React', 'Node.js', 'PostgreSQL', 'Stripe'], 
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800', 
          'https://github.com', 
          true,
          true,
          'contact',
          0
        );
      `);
      console.log('✅ Sample projects inserted');
    }

    console.log('✅ All tables initialized successfully');
  } catch (error) {
    console.error('❌ Database init error:', error);
  }
};

module.exports = initDB;
