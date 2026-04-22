Paleidimas (pirmą kartą)

Projekto atsisiuntimas

git clone https://github.com/EdvinasPuidokas/PortfolioMano.git
cd PortfolioMano

Backend

cd backend
npm install

Sukurk .env failą backend aplanke:

MONGO_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=supersecretkey
PORT=5000

Paleidimas

npm start

Backend adresas:
http://localhost:5000

Frontend

Naujame terminale:

cd admin
npm install
npm run dev

Frontend adresas:
http://localhost:5173

Test paskyros

Admin:

email: admin@test.com
password: 123456

Moderator:

email: mod@test.com
password: 123456

User:

email: user@test.com
password: 123456