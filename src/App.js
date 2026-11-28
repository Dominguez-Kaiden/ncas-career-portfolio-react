
import './App.scss';
import {Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Experience from'./components/Experience'
import Career from './components/Career'
import Resume from './components/Resume'




function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Experience />} />
          <Route path="career" element={<Career />} />
          <Route path="resume" element={<Resume />} />
         


        </Route>
      </Routes>
    </>
  );
}

export default App;
