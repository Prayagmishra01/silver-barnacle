import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time)=>{
  lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0, 0)

// Header Scroll Effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile Menu
const menuBtn = document.querySelector('.menu-btn');
const navbar = document.querySelector('.navbar');

menuBtn.addEventListener('click', () => {
  navbar.classList.toggle('active');
  const icon = menuBtn.querySelector('i');
  if (navbar.classList.contains('active')) {
    icon.classList.remove('bx-menu');
    icon.classList.add('bx-x');
  } else {
    icon.classList.remove('bx-x');
    icon.classList.add('bx-menu');
  }
});

// Close mobile menu on link click
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    const icon = menuBtn.querySelector('i');
    icon.classList.remove('bx-x');
    icon.classList.add('bx-menu');
  });
});

// Animations with GSAP

// Hero Animation
const heroTimeline = gsap.timeline();
heroTimeline.to('.hero h1', {
  y: 0,
  opacity: 1,
  duration: 1,
  ease: 'power3.out',
  delay: 0.2
})
.to('.hero p', {
  y: 0,
  opacity: 1,
  duration: 1,
  ease: 'power3.out'
}, "-=0.6")
.to('.hero-buttons', {
  y: 0,
  opacity: 1,
  duration: 1,
  ease: 'power3.out'
}, "-=0.6");

// Hero Parallax
gsap.to('.hero-bg', {
  yPercent: 30,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});

// Section Titles Fade Up
gsap.utils.toArray('.section-title').forEach(title => {
  gsap.from(title, {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: title,
      start: 'top 85%',
    }
  });
});

// Services and Features GSAP animations removed to ensure visibility.

// Parallax Image Effect
gsap.to('.parallax-img img', {
  yPercent: 20,
  ease: 'none',
  scrollTrigger: {
    trigger: '.parallax-img',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true
  }
});
