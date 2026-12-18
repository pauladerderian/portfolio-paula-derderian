# Portfolio – Paula Derderian

![Portfolio homepage](images/readme-screenshot.webp)

My front-end developer portfolio: a single page application that shows my projects, my CV and my cover letter.

[View the live site](https://pauladerderian.github.io/portfolio-paula-derderian/)

## Description

This portfolio was made for the Portfolio 1 course assignment in my Front-end Development studies at Noroff. It shows three of my projects, each with a thumbnail, a short description and links to the code and the live site.

The design is based on my [UX/UI portfolio](https://pauladerderian.com), with the same colours and fonts, so both portfolios feel like one personal brand.

Main features:

- Single page application: one HTML page, with navigation links that scroll to each section
- Project cards created with JavaScript from an array of project objects, so a new project only needs one new object in the list
- Mobile-first responsive design (mobile, tablet and desktop)
- Sticky navigation bar and smooth scrolling (turned off for users who prefer reduced motion)
- Accessibility: skip link, visible focus styles, alt text, and hidden text so screen readers can tell the project buttons apart
- CV and cover letter available as PDFs
- CSS organised with variables for colours, fonts and shapes

### Projects shown

- **Rainy Days** (Cross Course Project): responsive e-commerce site, HTML and CSS
- **Rainy Days with JavaScript** (JavaScript 1): products from an API, a cart and a checkout
- **Community Science Museum** (Semester Project 1): child-friendly, accessible website, HTML and CSS

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- [Figma](https://www.figma.com/) for the design

No frameworks or libraries were used.

## Getting Started

### Installing

1. Clone the repo:

```bash
git clone https://github.com/pauladerderian/portfolio-paula-derderian.git
```

2. No dependencies to install. The project uses plain HTML, CSS and JavaScript.

### Running

Open `index.html` in your browser, or use the Live Server extension in VS Code.

### Adding a project

Add a new object to the `projects` array in `js/main.js`, with a title, course, teaser, image, image alt text, tags and links. The card is created automatically.

## Contributing

This is a school project, so I'm not taking contributions. Feedback is very welcome though. Feel free to open an issue or contact me.

## Contact

[My front-end portfolio](https://pauladerderian.github.io/portfolio-paula-derderian/)

[My UX/UI portfolio](https://pauladerderian.com)

[My LinkedIn page](https://www.linkedin.com/in/pauladerderianjuarez/)

## Acknowledgments

- My teachers at Noroff for their feedback.
- **AI use:** I used Claude (December 2026) as a support tool throughout the project. It helped me plan the portfolio structure, understand and implement the JavaScript functionality for the project cards, and review my CSS by pointing out potential improvements and inconsistencies. I also used it for spellchecking my CV and cover letter. All coding was implemented and reviewed by me, and all design decisions and final content are my own.
