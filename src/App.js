import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css';
import AllNotifications from "./pages/AllNotifications";
import PriorityNotifications from "./pages/PriorityNotifications";
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <BrowserRouter>
      <div className="app-layout">
        <AppBar
          position="sticky"
          elevation={scrolled ? 4 : 0}
          sx={{
            transition: 'all 200ms ease',
            backgroundColor: scrolled ? 'white' : 'transparent',
            color: scrolled ? 'text.primary' : 'text.primary',
            boxShadow: scrolled ? undefined : 'none'
          }}
        >
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Campus Notifications  
            </Typography>
            <Button color="inherit" component={Link} to="/">All</Button>
            <Button color="inherit" component={Link} to="/priority">Priority</Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" className="main-content" sx={{ marginTop: 3 }}>
          <Routes>
            <Route path="/" element={<AllNotifications />} />
            <Route path="/priority" element={<PriorityNotifications />} />
          </Routes>
        </Container>
      </div>
    </BrowserRouter>
  );
}

export default App;