  const steps = document.querySelectorAll(".step");
    const images = document.querySelectorAll(".image-container img");
    const overlayText = document.getElementById("overlayText");

    const captions = [
      "Transforming ideas into innovative, functional, and impactful digital solutions with precision and creativity. We bridge imagination and technology to build future-ready solutions.",
      "Crafting visually stunning experiences where every pixel matters. Our attention to detail ensures excellence in design and execution.",
      "A place where ideas take flight. We turn imagination into practical strategies and scalable solutions.",
      "Delivering pixel-perfect solutions that combine creativity, usability, and technical expertise.",
      "Inspiring brands to create, innovate, and repeat success stories with our unique approach."
    ];

    steps.forEach(step => {
      step.addEventListener("click", () => {
        steps.forEach(s => s.classList.remove("active"));
        step.classList.add("active");

        const target = step.getAttribute("data-target");
        images.forEach(img => img.classList.remove("active"));
        images[target].classList.add("active");

        overlayText.classList.add("hide");
        setTimeout(() => {
          overlayText.textContent = captions[target];
          overlayText.classList.remove("hide");
        }, 300);
      });
    });


    