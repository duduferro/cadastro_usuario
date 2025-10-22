import { useState } from 'react'
import { Header } from './components/Header';
import { UserForm } from './components/UserForm';
import './App.css'

function App() {
    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <UserForm />
            </main>
        </div>
    );
}

export default App
