const express = require('express')
const cors = require('cors')
const db = require('./db')

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// GET /api/pincode/:pincode - exact pincode match
app.get('/api/pincode/:pincode', (req, res) => {
  const { pincode } = req.params

  if (!/^\d{6}$/.test(pincode)) {
    return res.status(400).json({ message: 'Please enter a valid Bangalore pincode.' })
  }

  db.all('SELECT * FROM pincodes WHERE pincode = ?', [pincode], (err, rows) => {
    if (err) {
      console.log(err)
      return res.status(500).json({ message: 'Server error' })
    }

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Pincode not found' })
    }

    res.json(rows)
  })
})

// GET /api/area/:name - partial match on area name (case insensitive)
app.get('/api/area/:name', (req, res) => {
  const { name } = req.params

  // was matching everything when name was empty/just spaces, adding a check for that
  if (!name || name.trim() === '') {
    return res.status(400).json({ message: 'Please enter an area name.' })
  }

  const searchTerm = `%${name.trim()}%`

  db.all('SELECT * FROM pincodes WHERE area_name LIKE ? COLLATE NOCASE', [searchTerm], (err, rows) => {
    if (err) {
      console.log(err)
      return res.status(500).json({ message: 'Server error' })
    }

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Area not found' })
    }

    res.json(rows)
  })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
