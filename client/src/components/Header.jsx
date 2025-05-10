import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  InputBase, 
  Paper, 
  Box, 
  Popper, 
  List, 
  ListItem, 
  ListItemText, 
  Fade, 
  Container,
  Button,
  Drawer,
  ListItemButton,
  useTheme,
  Divider
} from '@mui/material';
import { 
  Search as SearchIcon, 
  DarkMode, 
  LightMode, 
  Menu as MenuIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// Styled search component
const SearchBox = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
      '&:focus': {
        width: '30ch',
      },
    },
  },
}));

// Styled menu item for search results
const SearchResultItem = styled(ListItem)(({ theme }) => ({
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
    cursor: 'pointer',
  },
}));

const Header = ({ toggleDarkMode, darkMode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  
  // List of PDF tools for search
  const pdfTools = [
    { id: 1, name: 'Add page numbers', urlSlug: 'add-page-numbers' },
    { id: 2, name: 'Compress PDF', urlSlug: 'compress-pdf', popular: true },
    { id: 3, name: 'Extract PDF images', urlSlug: 'extract-pdf-images' },
    { id: 4, name: 'Images to PDF', urlSlug: 'images-to-pdf' },
    { id: 5, name: 'JPG to PDF', urlSlug: 'jpg-to-pdf' },
    { id: 6, name: 'Merge PDF', urlSlug: 'merge-pdf', popular: true },
    { id: 7, name: 'PDF Overlay watermark', urlSlug: 'pdf-overlay-watermark' },
    { id: 8, name: 'PDF to images', urlSlug: 'pdf-to-images' },
    { id: 9, name: 'PDF to Word', urlSlug: 'pdf-to-word', popular: true },
    { id: 10, name: 'Protect PDF', urlSlug: 'protect-pdf' },
    { id: 11, name: 'Remove PDF', urlSlug: 'remove-pdf' },
    { id: 12, name: 'Rotate PDF pages', urlSlug: 'rotate-pdf-pages' },
    { id: 13, name: 'Split PDF', urlSlug: 'split-pdf' },
    { id: 14, name: 'Unlock PDF', urlSlug: 'unlock-pdf' },
    { id: 15, name: 'Web optimize PDF', urlSlug: 'web-optimize-pdf' },
    { id: 16, name: 'Webpage to PDF', urlSlug: 'webpage-to-pdf' }
  ];

  // Popular tools for quick access
  const popularTools = pdfTools.filter(tool => tool.popular);

  // Handle search
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setAnchorEl(e.currentTarget);
  };

  // Filter tools based on search query
  const filteredTools = searchQuery ? pdfTools.filter(tool => 
    tool.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) : [];

  // Handle selecting a tool from search results
  const handleToolSelect = (tool) => {
    navigate(`/${tool.urlSlug}`);
    setSearchQuery('');
    setAnchorEl(null);
    setMobileDrawerOpen(false);
  };

  // Mobile drawer handling
  const toggleMobileDrawer = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const openSearch = Boolean(anchorEl) && searchQuery.length > 0 && filteredTools.length > 0;
  const searchId = openSearch ? 'search-popper' : undefined;

  return (
    <AppBar 
      position="sticky" 
      color="primary" 
      elevation={0}
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ py: 1 }}>
          {/* Logo/Title */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
              flexGrow: { xs: 1, md: 0 }
            }}
          >
            PDF Toolkit
          </Typography>

          {/* Desktop Navigation */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {popularTools.map((tool) => (
              <Button 
                key={tool.id}
                component={Link} 
                to={`/${tool.urlSlug}`}
                color="inherit"
                sx={{ 
                  my: 2, 
                  mx: 1,
                  display: 'block',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 1
                  }
                }}
              >
                {tool.name}
              </Button>
            ))}
          </Box>

          {/* Search */}
          <SearchBox sx={{ position: 'relative', display: { xs: 'none', sm: 'block' } }}>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search tools…"
              inputProps={{ 'aria-label': 'search' }}
              value={searchQuery}
              onChange={handleSearchChange}
              aria-describedby={searchId}
            />
            <Popper 
              id={searchId}
              open={openSearch}
              anchorEl={anchorEl}
              placement="bottom-start"
              transition
              sx={{ zIndex: 1301, width: anchorEl?.offsetWidth }}
            >
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={350}>
                  <Paper elevation={3} sx={{ mt: 0.5, maxHeight: 300, overflow: 'auto' }}>
                    <List>
                      {filteredTools.map((tool) => (
                        <SearchResultItem 
                          key={tool.id}
                          onClick={() => handleToolSelect(tool)}
                        >
                          <ListItemText primary={tool.name} />
                        </SearchResultItem>
                      ))}
                    </List>
                  </Paper>
                </Fade>
              )}
            </Popper>
          </SearchBox>

          {/* Dark mode toggle */}
          <Box sx={{ ml: 2 }}>
            <IconButton
              edge="end"
              onClick={toggleDarkMode}
              color="inherit"
              aria-label="toggle dark mode"
              sx={{
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              {darkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Box>

          {/* Mobile menu button */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, ml: 1 }}>
            <IconButton
              size="large"
              aria-label="show more"
              aria-haspopup="true"
              onClick={toggleMobileDrawer}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Mobile drawer */}
          <Drawer
            anchor="right"
            open={mobileDrawerOpen}
            onClose={toggleMobileDrawer}
            sx={{
              '& .MuiDrawer-paper': {
                width: '85%', 
                maxWidth: 300,
                boxSizing: 'border-box',
              },
            }}
          >
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">PDF Tools</Typography>
              <IconButton onClick={toggleMobileDrawer}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Divider />
            <Box sx={{ width: '100%', p: 2 }}>
              {/* Mobile search */}
              <SearchBox sx={{ mb: 2, width: '100%', bgcolor: theme.palette.action.hover }}>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  sx={{ width: '100%' }}
                  placeholder="Search tools…"
                  inputProps={{ 'aria-label': 'search' }}
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </SearchBox>
              
              {searchQuery && filteredTools.length > 0 ? (
                <List>
                  {filteredTools.map((tool) => (
                    <ListItemButton 
                      key={tool.id}
                      onClick={() => handleToolSelect(tool)}
                    >
                      <ListItemText primary={tool.name} />
                    </ListItemButton>
                  ))}
                </List>
              ) : (
                <>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Popular Tools
                  </Typography>
                  <List>
                    {popularTools.map((tool) => (
                      <ListItemButton 
                        key={tool.id}
                        onClick={() => handleToolSelect(tool)}
                      >
                        <ListItemText primary={tool.name} />
                      </ListItemButton>
                    ))}
                  </List>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    All Tools
                  </Typography>
                  <List>
                    {pdfTools.map((tool) => (
                      <ListItemButton 
                        key={tool.id}
                        onClick={() => handleToolSelect(tool)}
                      >
                        <ListItemText primary={tool.name} />
                      </ListItemButton>
                    ))}
                  </List>
                </>
              )}
            </Box>
          </Drawer>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;