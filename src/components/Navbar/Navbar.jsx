import React, {useState} from 'react';
import {AppBar,Toolbar,Typography,Container,Button,Box,List,ListItemButton, ListItem, Icon} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import CoffeeIcon from '@mui/icons-material/Coffee';
import Drawer from '@mui/material/Drawer';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery'
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';


const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme= useTheme();
  const ismobile = useMediaQuery(theme.breakpoints.down('md'));

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const drawerLinks = [
    {
      text: "Home",
      link: "#home"
    },
    {
      text: "Menu",
      link: "#menu"
    },
    {      text: "About",
      link: "#about"
    },
    {
      text: "Contact",
      link: "#Contact"
    }
  ];
  return (
       <>
        <AppBar position="sticky" color="primary">
          <Toolbar sx={{ justifyContent: 'space-between' }}>
              <Typography variant="h5" sx={{ flexGrow: 1, display: 'inline', fontFamily: 'Eagle Lake, serif'}}>
                <CoffeeIcon/> Coffee Shop
              </Typography>
              {ismobile &&(
                <IconButton color="inherit" onClick={toggleDrawer(true)}>
                  <MenuIcon/>
                </IconButton>
              )
            }
{!ismobile && (
  <>
    <Button color="inherit" href="#home">Home</Button>
    <Button color="inherit" href="#menu">Menu</Button>
    <Button color="inherit" href="#about">About</Button>
    <Button color="inherit" href="#contact">Contact</Button>
  </>
)}
            
          </Toolbar>
        </AppBar>
        <Drawer anchor='right' open={drawerOpen} onClose={toggleDrawer(false)}>
          <Box sx={{ mt:10, width: 200 }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
            <List>
              {drawerLinks.map((linkItem, index) => (
                <ListItem key={index} disablePadding>
                  <ListItemButton 
                    component="a" 
                    href={linkItem.link}
                    onClick={toggleDrawer(false)}
                    aria-label={`Navigate to ${linkItem.text}`}
                  >
                    <ListItemText primary={linkItem.text} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
       </>
  ); 
};

export default Navbar;