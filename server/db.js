const sqlite3 = require('sqlite3').verbose()
const path = require('path')

const db = new sqlite3.Database(path.join(__dirname, 'pincodes.db'))

// sample data - around 100 Bangalore pincodes
// most are "Delivered" status, a few marked non-delivery for testing
const pincodeData = [
  ['560001', 'Bangalore GPO', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560002', 'Bangalore Bazaar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560003', 'Malleswaram', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560004', 'Basavanagudi', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560005', 'Fraser Town', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560006', 'Palace Guttahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560007', 'Kumara Park', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560008', 'Vasanth Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560009', 'Bangalore Cantonment', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560010', 'Gandhi Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560011', 'Jayanagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560012', 'Indian Institute of Science', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560013', 'Kamakshipalya', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560014', 'Sampangi Rama Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560015', 'Prakash Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560016', 'Srirampuram', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560017', 'Doorvaninagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560018', 'Subhash Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560019', 'Jagajivanram Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560020', 'Bangalore University', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560021', 'Sadashiva Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560022', 'Sanjay Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560023', 'Vidhana Soudha', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560024', 'Malleswaram West', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560025', 'Richmond Town', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560026', 'Chamrajpet', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560027', 'Cox Town', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560028', 'Wilson Garden', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560029', 'National Games Village', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560030', 'Jalahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560032', 'Sahakar Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560033', 'Jeevanbheemanagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560034', 'Koramangala', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560035', 'Bharathnagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560036', 'Anandnagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560037', 'Marathahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560038', 'Domlur', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560040', 'Vijayanagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560041', 'Jayanagar East', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560042', 'Vasanth Nagar South', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560043', 'CV Raman Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560044', 'Sarvagnanagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560045', 'Peenya', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560046', 'HAL Bangalore', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560047', 'Adugodi', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560048', 'Domlur Layout', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560049', 'Someshwarapura', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560050', 'Rajajinagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560051', 'Vyalikaval', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560052', 'Malleswaram North', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560053', 'Rajajinagar Industrial Town', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560054', 'Nagapura', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560055', 'Peenya Industrial Area', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560056', 'Nagarabhavi', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560057', 'Kathriguppe', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560058', 'Rajarajeshwari Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560059', 'Ganganagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560060', 'Nandini Layout', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560061', 'Kengeri', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560062', 'Nagarbhavi 2nd Stage', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560063', 'Kengeri Satellite Town', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560064', 'Vinayaka Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560066', 'Whitefield', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560067', 'Kadugodi', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560068', 'Bommanahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560069', 'Uttarahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560070', 'BTM Layout', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560071', 'Koramangala 4th Block', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560072', 'Muneshwara Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560073', 'Nayandahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560074', 'JP Nagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560075', 'Banashankari', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560076', 'Bilekahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560077', 'Konanakunte', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560078', 'Yelahanka', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560079', 'Yelahanka New Town', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560080', 'Sanjay Nagar 2nd Stage', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560082', 'Munnekolala', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560083', 'Varthur', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560084', 'Kadubeesanahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560085', 'Bellandur', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560086', 'HSR Layout', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560087', 'Doddanekundi', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560088', 'Mahadevapura', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560089', 'Krishnarajapuram', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560090', 'Kengeri Upanagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560091', 'Kudlu', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560092', 'Vidyaranyapura', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560093', 'Devasandra', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560094', 'Konena Agrahara', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560095', 'Bommasandra', 'Bangalore Urban', 'Karnataka', 'Non-Delivery'],
  ['560096', 'Devanahalli', 'Bangalore Rural', 'Karnataka', 'Non-Delivery'],
  ['560097', 'Chandra Layout', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560098', 'Basaveshwaranagar', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560099', 'HBR Layout', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560100', 'Electronic City', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560102', 'Marathahalli Colony', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560103', 'Iblur', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560104', 'Begur', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560105', 'Hulimavu', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560106', 'Kaggadasapura', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560107', 'Kasavanahalli', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560108', 'Chikkalasandra', 'Bangalore Urban', 'Karnataka', 'Delivered'],
  ['560109', 'Bannerghatta', 'Bangalore Urban', 'Karnataka', 'Non-Delivery'],
  ['560110', 'Kannuru', 'Bangalore Rural', 'Karnataka', 'Non-Delivery'],
]

// create table and insert data if not already present
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS pincodes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pincode TEXT NOT NULL,
      area_name TEXT NOT NULL,
      district TEXT NOT NULL,
      state TEXT NOT NULL,
      delivery_status TEXT NOT NULL
    )
  `)

  db.get('SELECT COUNT(*) as count FROM pincodes', (err, row) => {
    if (err) {
      console.log('Error checking pincodes table:', err)
      return
    }

    // only seed if table is empty, avoids duplicate rows on every server restart
    if (row.count === 0) {
      const insertStmt = db.prepare(
        'INSERT INTO pincodes (pincode, area_name, district, state, delivery_status) VALUES (?, ?, ?, ?, ?)'
      )
      pincodeData.forEach((row) => {
        insertStmt.run(row)
      })
      insertStmt.finalize()
      console.log('Seeded pincodes table with sample data')
    }
  })
})

module.exports = db
