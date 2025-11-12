exports.getHome = (req, res) => {
  res.render('home', { title: 'Mini-Projet DevOps', message: 'Bienvenue sur l\'application DevOps!' });
};
