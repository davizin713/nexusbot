const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const logger = require('../src/utils/logger');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const apiRoutes = require('./routes/api');

function startDashboard(client) {
  const app = express();

  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, 'views'));

  app.use(express.static(path.join(__dirname, 'public')));
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'nexusbot-fallback-secret',
      resave: false,
      saveUninitialized: false,
      store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: 'sessions',
      }),
      cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 },
    })
  );

  // A MÁGICA DA CORREÇÃO AQUI: Mudando "client" para "botClient"
  app.use((req, res, next) => {
    res.locals.botClient = client; 
    res.locals.user = req.session?.user || null;
    next();
  });

  app.use('/auth', authRoutes);
  app.use('/dashboard', dashboardRoutes);
  app.use('/api', apiRoutes);

  app.get('/', (req, res) => {
    res.render('index', {
      guildCount: client.guilds.cache.size,
      userCount: client.guilds.cache.reduce((acc, g) => acc + g.memberCount, 0),
    });
  });

  app.use((req, res) => {
    res.status(404).render('error', { message: 'Page not found.' });
  });

  app.use((err, req, res, next) => {
    console.error('Dashboard error:', err);
    res.status(500).render('error', { message: 'Something went wrong.' });
  });

  const port = process.env.DASHBOARD_PORT || 3000;
  app.listen(port, () => {
    logger.success(`Dashboard running on http://localhost:${port}`);
  });

  return app;
}

module.exports = { startDashboard };