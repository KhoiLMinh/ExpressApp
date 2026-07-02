const getHomePage = (req, res) => {
    res.render('home');
}

const getAboutPage = (req, res) => {
    res.render('about');
}

module.exports = {
    getHomePage,
    getAboutPage
}