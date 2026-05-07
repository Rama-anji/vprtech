"use client";

import { useEffect } from "react";

export function LightweightAnimations() {
  useEffect(() => {
    // Add lightweight CSS animations
    const style = document.createElement('style');
    style.textContent = `
      /* Ultra-lightweight animations for 60fps performance */
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
      }
      
      @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }
      
      .animate-fade-in {
        animation: fadeInUp 0.3s ease-out forwards;
      }
      
      .animate-slide-in {
        animation: slideInLeft 0.4s ease-out forwards;
      }
      
      .animate-scale {
        animation: scaleIn 0.2s ease-out forwards;
      }
      
      .animate-pulse-light {
        animation: pulse 2s ease-in-out infinite;
      }
      
      /* Hover effects with GPU acceleration */
      .hover-lift {
        transition: transform 0.2s ease-out;
        will-change: transform;
      }
      
      .hover-lift:hover {
        transform: translateY(-2px);
      }
      
      .hover-scale {
        transition: transform 0.2s ease-out;
        will-change: transform;
      }
      
      .hover-scale:hover {
        transform: scale(1.02);
      }
      
      /* Smooth scroll behavior */
      html {
        scroll-behavior: smooth;
      }
      
      /* Optimize images for animation */
      img {
        image-rendering: -webkit-optimize-contrast;
        image-rendering: crisp-edges;
      }
    `;
    
    document.head.appendChild(style);
    
    // Add animation classes to elements
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          
          // Add appropriate animation class based on element type
          if (element.classList.contains('premium-card')) {
            element.classList.add('animate-fade-in');
          } else if (element.classList.contains('gradient-hero')) {
            element.classList.add('animate-slide-in');
          } else if (element.classList.contains('section-padding')) {
            element.classList.add('animate-scale');
          }
          
          observer.unobserve(element);
        }
      });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.premium-card, .gradient-hero, .section-padding').forEach(el => {
      observer.observe(el);
    });
    
    // Add hover effects to interactive elements
    document.querySelectorAll('a, button, .premium-card').forEach(el => {
      el.classList.add('hover-lift');
    });
    
    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style);
      }
    };
  }, []);

  return null;
}
