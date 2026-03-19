import './styles/index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Account } from '@/pages/account'
import { Editor } from '@/pages/editor'
import { Home } from '@/pages/home'
import { Login } from '@/pages/login'
import { Register } from '@/pages/register'

export default function App() {
    return(
        <BrowserRouter>
            <Routes>
                <Route index element={ <Home/> } />
                <Route
                    path='/account'
                    element={ <Account/> }
                />
                <Route
                    path='/editor'
                    element={ <Editor/> }
                />
                <Route
                    path='/login'
                    element={ <Login/> }
                />
                <Route
                    path='/register'
                    element={ <Register/> }
                />
            </Routes>
        </BrowserRouter>
    )
}