import React from "react";
import PropTypes from "prop-types";
import { Button, Container } from "@mui/material";

const Header = () => {
  return (
    <div className="bg-slate-800 text-white py-3">
      <Container maxWidth="lg">
        <nav className="flex items-center justify-between">
          <a className="text-xl font-bold" href="/">
            Logo
          </a>
          <ul className="flex gap-6 items-center justify-between">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
            <li>
              <a href="/adminPanel">Admin panel</a>
            </li>
            <li>
              <a href="/wishlist">Wishlist</a>
            </li>
          </ul>
          <a href="/login">
            <Button variant="contained">Login</Button>
          </a>
        </nav>
      </Container>
    </div>
  );
};

Header.propTypes = {};

export default Header;
