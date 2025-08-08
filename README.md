# 🚀 React + TypeScript Checkpoint

This is a simple React application built with TypeScript as part of a GOMYCODE checkpoint.  
The objective was to convert basic JavaScript components into TypeScript and write clean, well-commented code.

---

## 📁 Project Structure

react-ts-checkpoint/
├── public/
├── src/
│ ├── components/
│ │ ├── Greeting.tsx
│ │ ├── Greeting.css
│ │ ├── Counter.tsx
│ │ └── Counter.css
│ ├── types/
│ │ └── index.d.ts
│ ├── App.tsx
│ ├── App.css
│ └── index.tsx
├── package.json
├── tsconfig.json
└── README.md



## 🧠 What I Learned

- Using **TypeScript with React**
- Typing **functional components** with `React.FC`
- Typing **class components** with `Component<Props, State>`
- Defining **global types** in `index.d.ts`
- Writing **modular CSS**
- Structuring a React app in a clean way

---

## 🧩 Components

### 🔹 Greeting (Functional Component)

- Accepts a `name` prop (`string`)
- Returns a simple greeting message

```tsx
interface GreetingProps {
  name: string;
}
🔹 Counter (Class Component)
Has a local count state (number)

Increments the counter on button click

ts
Copy
Edit
interface CounterState {
  count: number;
}
🖼️ Preview

▶️ How to Run
Clone the repository

bash
Copy
Edit
git clone https://github.com/aceflaatiri-dev/react-ts-checkpoint.git
cd react-ts-checkpoint
Install dependencies

bash
Copy
Edit
npm install
Run the app

bash
Copy
Edit
npm start
The app will open at http://localhost:3000

🧪 Bonus
✅ Fully typed props and state

✅ Clear file/folder structure

✅ Custom CSS for each component

✅ Global types defined in src/types/index.d.ts

