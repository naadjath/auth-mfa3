const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

// utilisateurs stockés en mémoire
let users = {}
let sessions = {}

// inscription
app.post('/register', (req, res) => {
    const { username, password, passphrase } = req.body
    if (users[username]) {
        return res.json({ ok: false, msg: 'Utilisateur déjà existant' })
    }
    users[username] = {
        password: password,
        passphrase: passphrase,
        smsCode: null,
        step: 0
    }
    res.json({ ok: true, msg: 'Compte créé' })
})

// etape 1 : login
app.post('/login', (req, res) => {
    const { username, password } = req.body
    const user = users[username]
    if (!user || user.password !== password) {
        return res.json({ ok: false, msg: 'Identifiants incorrects' })
    }
    // on génère un code SMS fictif
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    user.smsCode = code
    user.step = 1
    console.log('Code SMS pour ' + username + ' : ' + code)
    res.json({ ok: true, msg: 'Code SMS envoyé', code: code })
})

// etape 2 : vérif SMS
app.post('/verify-sms', (req, res) => {
    const { username, code } = req.body
    const user = users[username]
    if (!user || user.step !== 1) {
        return res.json({ ok: false, msg: 'Erreur étape' })
    }
    if (user.smsCode !== code) {
        return res.json({ ok: false, msg: 'Code incorrect' })
    }
    user.step = 2
    res.json({ ok: true, msg: 'SMS validé' })
})

// etape 3 : passphrase
app.post('/verify-passphrase', (req, res) => {
    const { username, passphrase } = req.body
    const user = users[username]
    if (!user || user.step !== 2) {
        return res.json({ ok: false, msg: 'Erreur étape' })
    }
    if (user.passphrase !== passphrase) {
        return res.json({ ok: false, msg: 'Phrase secrète incorrecte' })
    }
    user.step = 3

    const token = Math.random().toString(36).substring(2) + Date.now()
    sessions[token] = username
    console.log(' Connexion réussie pour ' + username)

    res.json({ ok: true, msg: 'Accès accordé !', token, username, passphrase: user.passphrase })
})


app.post('/logout', (req, res) => {
    const { token } = req.body
    const username = sessions[token]
    if (username) {
        delete sessions[token]
        if (users[username]) users[username].step = 0
        console.log(' Déconnexion de ' + username)
    }
    res.json({ ok: true })
})
app.listen(3001, () => {
    console.log('serveur sur http://localhost:3001')
})