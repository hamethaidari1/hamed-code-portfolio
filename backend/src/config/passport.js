const passport = require('passport'); 
const GoogleStrategy = require('passport-google-oauth20').Strategy; 
const GithubStrategy = require('passport-github2').Strategy; 
const pool = require('./database'); 

passport.use(new GoogleStrategy({ 
  clientID: process.env.GOOGLE_CLIENT_ID, 
  clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
  callbackURL: '/api/auth/google/callback' 
}, async (accessToken, refreshToken, profile, done) => { 
  try { 
    const email = profile.emails[0].value; 
    const name = profile.displayName; 
    
    let user = await pool.query( 
      'SELECT * FROM users WHERE email = $1', [email] 
    ); 
    
    if (user.rows.length === 0) { 
      user = await pool.query( 
        `INSERT INTO users 
         (username, email, password_hash, role) 
         VALUES ($1, $2, $3, 'user') 
         RETURNING *`, 
        [name.replace(/\s+/g, '_'), email, 'google_oauth'] 
      ); 
    } 
    
    return done(null, user.rows[0]); 
  } catch (err) { 
    return done(err, null); 
  } 
})); 

passport.use(new GithubStrategy({ 
  clientID: process.env.GITHUB_CLIENT_ID, 
  clientSecret: process.env.GITHUB_CLIENT_SECRET, 
  callbackURL: '/api/auth/github/callback', 
  scope: ['user:email'] 
}, async (accessToken, refreshToken, profile, done) => { 
  try { 
    const email = profile.emails?.[0]?.value || 
                  `${profile.username}@github.com`; 
    const name = profile.username; 
    
    let user = await pool.query( 
      'SELECT * FROM users WHERE email = $1', [email] 
    ); 
    
    if (user.rows.length === 0) { 
      user = await pool.query( 
        `INSERT INTO users 
         (username, email, password_hash, role) 
         VALUES ($1, $2, $3, 'user') 
         RETURNING *`, 
        [name, email, 'github_oauth'] 
      ); 
    } 
    
    return done(null, user.rows[0]); 
  } catch (err) { 
    return done(err, null); 
  } 
}));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    done(null, result.rows[0]);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
