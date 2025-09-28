import logo from './2.png';
import './Rotate Image.css';
import { useState } from 'react';
import React, { Component } from 'react';


export function RotateImage() {
  return (
        <div className="furniture-container">
        <div 
          className="furniture-chair"
          aria-label="3D visualization of a modern chair">
          <img src={logo} className="App-logo" alt="logo" />
         
        </div>
        </div>
  );
}

