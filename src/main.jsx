import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import Register from './views/auth/register/Register.jsx'
import Login from './views/auth/login/Login.jsx'
import Account from './views/account/Account.jsx'
import Placeholder from './views/placeholder/Placeholder.jsx'
import MarkdownEditor from './views/markdown-editor/MarkdownEditor.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route index element={<Placeholder/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/account' element={<Account/>}/>
      <Route path='/editor' element={<MarkdownEditor/>}/>
    </Routes>
  </BrowserRouter>
)
