import { Link } from 'react-router-dom'
export default function NotFound() { return <main className="wrap min-h-screen grid place-items-center text-center"><div><h1 className="display text-8xl md:text-[12rem]">404</h1><p className="muted text-lg mb-6">This page doesn't exist.</p><Link to="/" className="btn btn-dark">Back to Home</Link></div></main> }
