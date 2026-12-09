# GastroReserva (Laboratorio Local)
## Backend (Flask)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
## App Móvil (Expo)
Cambia `TU_IP_LOCAL` en `src/services/storageService.js` por la IP local de tu PC.
```bash
npm install
npx expo start
```