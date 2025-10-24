import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./scenes/Dashboard/index.jsx";
import Team from "./Team/Team.jsx";
import AddUser from "./Team/AddUser.jsx"
import EditUser from "./Team/EditUser.jsx"
import DeleteUser from "./Team/deleteUser.jsx"
import Invoices from "./scenes/invoices";
import Contacts from "./scenes/contacts";
import Bar from "./scenes/bar";
import Form from "./scenes/form";
import Line from "./scenes/line";
import Pie from "./scenes/pie";
import FAQ from "./scenes/FAQ";
import Geography from "./scenes/geography";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Calender from './scenes/calendar/calendar'
import Login from "./login/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./layout/Layout";


function App() {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        
            <Routes>
            
            <Route path="/login" element={<Login />} />
            <Route path="/" element={ 
              <ProtectedRoute> 
                <Layout>
                <Dashboard />
                </Layout>
              
              </ProtectedRoute>
              } />
              
            <Route path="/team" element={ 
              <ProtectedRoute> 
             <Layout>
              <Team /> 
             </Layout>
              </ProtectedRoute>
              } />
            <Route path="/team/add-user" element={
            <ProtectedRoute>
              <Layout>
                <AddUser />
              </Layout>
            </ProtectedRoute>
          }
        />


          <Route path="/team/edit/:id" element={
            <ProtectedRoute>
              <Layout>
                <EditUser/>
              </Layout>
            </ProtectedRoute>
          }
        />

          <Route path="/team/delete/:id" element={
            <ProtectedRoute>
              <Layout>
              <DeleteUser />
              </Layout>
            </ProtectedRoute>
          }
        />
           
             <Route path="/contacts" element={ 
              <ProtectedRoute> 
              <Layout>
              <Contacts />
              </Layout>
              </ProtectedRoute>
              } />

            <Route path="/invoices" element={ 
              <ProtectedRoute> 
              <Layout>
              <Invoices />
              </Layout>
              </ProtectedRoute>
              } />

            <Route path="/form" element={ 
              <ProtectedRoute> 
              <Layout>
              <Form />
             </Layout>
              </ProtectedRoute>
              } />

            <Route path="/bar" element={ 
              <ProtectedRoute> 
              <Layout>
              <Bar />
             </Layout>
              </ProtectedRoute>
              } />

            <Route path="/pie" element={ 
              <ProtectedRoute> 
              <Layout>
              <Pie/>
             </Layout>
              </ProtectedRoute>
              } />

            <Route path="/line" element={ 
              <ProtectedRoute> 
              <Layout>
              <Line />
             </Layout>
              </ProtectedRoute>
              } />

            <Route path="/faq" element={ 
              <ProtectedRoute> 
              <Layout>
              <FAQ />
             </Layout>
              </ProtectedRoute>
              } />
            
            <Route path="/calendar" element={ 
              <ProtectedRoute> 
                <Layout>
                  <Calender />
                </Layout>
              </ProtectedRoute>
              } />


            <Route path="/geography" element={ 
              <ProtectedRoute> 
              <Layout>
              <Geography />
             </Layout>
              </ProtectedRoute>
              } />

            </Routes>
         
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;