// Project Modal functionality
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("project-modal");
  const modalClose = document.querySelector(".modal-close");
  const projectCards = document.querySelectorAll(".project-card");

  // Project data
  const projectData = {
    "hbs-website": {
      title: "HBS Website",
      description:
        "Homo Bradypous Symbioticus is a fictional species concept exploring ways of being-with-others through community, sharing, and deceleration. It serves as a transdisciplinary framework in art and education, fostering collective experiences, participation, and solidarity.",
      backgroundImage: "./img/computer.png",
      video: "./img/web2.mp4",
      isEmoji: false,
      emoji: "🎨",
      tags: ["HTML", "CSS", "JavaScript", "Figma", "Version Control"],
      details:
        "Website created for an artist from Greece. The project involved designing a modern, responsive website that presents her work in a creative and interactive way while encouraging visitors to collaborate.",
    },
    "app-design": {
      title: "App Design",
      description:
        "This project involved designing a simple, user-friendly mobile app where fans could bid on authentic, signed shirts worn by their favorite football players. In addition to the app, I developed visual templates and design concepts for football clubs and the company to post on social media and the website.",
      image: "./img/app.png",
      isEmoji: false,
      emoji: "📱",
      tags: ["Prototyping", "Figma"],
      details:
        "These designs ensured a consistent, attractive presentation that could be easily adapted for promotions, marketing campaigns, and engaging the fan community. The project combined UX/UI design with branding and marketing, emphasizing clarity, usability, and visual appeal.",
      demoLink:
        "https://www.figma.com/design/72rUWJ6NIGfkM0CjerP8GN/MWS-Application?node-id=0-1&t=HV9Wwo3t2uqwLFC0-1",
    },
    "international-projects": {
      title: "Charrette project",
      description:
        "During my international studies at Fontys, I participated in a collaborative project in Copenhagen, Denmark, aimed at increasing the visibility and engagement of an existing building. This experience allowed me to apply UX/UI design principles in a real-world context while working with an international team.",
      carouselImages: [
        "./img/ig_post.jpeg",
        "./img/osramhuset_directory.jpg",
        "./img/mockup.jpeg",
        "./img/osramhuset_poster.jpg",
        "./img/signmockup.png",
      ],
      isEmoji: false,
      emoji: "🌎",
      tags: ["Photoshop", "Figma", "Problem-Solving"],
      details: `Our goal was to make the building more inviting and to increase public awareness of its purpose. I contributed to the project by:
                <ul>
                <li>Conducting user research and interviews to understand visitor needs</li>
                <li>Creating a research document synthesizing findings and insights</li>
                <li>Designing mockups of the building before and after the redesign</li>
                <li>Developing a social media campaign to promote the building</li>
                <li>Proposing innovative engagement solutions, such as activating the garden space with "Bring your coffee cup" initiatives</li>
                <li>Testing and iterating designs based on user feedback</li>
                </ul>`,
    },
  };

  // Open modal when project card is clicked
  projectCards.forEach((card) => {
    card.addEventListener("click", function () {
      const projectId = this.getAttribute("data-project");
      const project = projectData[projectId];

      if (project) {
        document.getElementById("modal-title").textContent = project.title;
        document.getElementById("modal-description").textContent =
          project.description;

        const modalImageContainer =
          document.getElementById("modal-placeholder");
        modalImageContainer.innerHTML = "";

        if (project.isEmoji) {
          modalImageContainer.textContent = project.emoji;
          modalImageContainer.style.fontSize = "4rem";
          modalImageContainer.style.color = "white";
        } else if (project.backgroundImage && project.video) {
          const container = document.createElement("div");
          container.style.position = "relative";
          container.style.display = "inline-block";
          container.style.width = "100%";
          container.style.maxWidth = "500px";
          container.style.padding = "40px";

          const computerImg = document.createElement("img");
          computerImg.src = project.backgroundImage;
          computerImg.alt = project.title + " - Computer";
          computerImg.style.width = "100%";
          computerImg.style.height = "auto";
          computerImg.style.display = "block";

          const video = document.createElement("video");
          video.src = project.video;
          video.autoplay = true;
          video.loop = true;
          video.muted = true;
          video.style.position = "absolute";
          video.style.top = "0.2%";
          video.style.left = "11.2%";
          video.style.width = "78.5%";
          video.style.height = "78.5%";
          video.style.borderRadius = "8px";
          video.style.cursor = "pointer";

          video.addEventListener("click", function (e) {
            e.stopPropagation();

            const videoOverlay = document.createElement("div");
            videoOverlay.style.position = "fixed";
            videoOverlay.style.top = "0";
            videoOverlay.style.left = "0";
            videoOverlay.style.width = "100%";
            videoOverlay.style.height = "100%";
            videoOverlay.style.backgroundColor = "rgba(0, 0, 0, 0.9)";
            videoOverlay.style.zIndex = "10000";
            videoOverlay.style.display = "flex";
            videoOverlay.style.alignItems = "center";
            videoOverlay.style.justifyContent = "center";
            videoOverlay.style.cursor = "pointer";

            const expandedVideo = document.createElement("video");
            expandedVideo.src = project.video;
            expandedVideo.autoplay = true;
            expandedVideo.loop = true;
            expandedVideo.muted = true;
            expandedVideo.controls = true;
            expandedVideo.style.maxWidth = "90%";
            expandedVideo.style.maxHeight = "90%";
            expandedVideo.style.borderRadius = "12px";

            videoOverlay.appendChild(expandedVideo);
            document.body.appendChild(videoOverlay);

            videoOverlay.addEventListener("click", function () {
              document.body.removeChild(videoOverlay);
            });

            function closeVideoOnEscape(event) {
              if (event.key === "Escape") {
                document.body.removeChild(videoOverlay);
                document.removeEventListener("keydown", closeVideoOnEscape);
              }
            }
            document.addEventListener("keydown", closeVideoOnEscape);
          });

          container.appendChild(computerImg);
          container.appendChild(video);
          modalImageContainer.appendChild(container);

          computerImg.onerror = function () {
            modalImageContainer.innerHTML = "";
            modalImageContainer.textContent = project.emoji;
            modalImageContainer.style.fontSize = "4rem";
            modalImageContainer.style.color = "white";
            modalImageContainer.classList.add("emoji-fallback");
          };

          video.onerror = function () {
            console.log("Video failed to load");
          };
        } else if (
          project.carouselImages &&
          project.carouselImages.length > 0
        ) {
          const carouselContainer = document.createElement("div");
          carouselContainer.style.position = "relative";
          carouselContainer.style.width = "100%";
          carouselContainer.style.maxWidth = "900px";
          carouselContainer.style.margin = "0 auto";
          carouselContainer.style.display = "flex";
          carouselContainer.style.alignItems = "center";
          carouselContainer.style.gap = "5px";

          const imageContainer = document.createElement("div");
          imageContainer.style.width = "100%";
          imageContainer.style.height = "450px";
          imageContainer.style.overflow = "hidden";
          imageContainer.style.borderRadius = "8px";
          imageContainer.style.position = "relative";
          imageContainer.style.flexGrow = "1";

          const carouselImg = document.createElement("img");
          carouselImg.style.width = "100%";
          carouselImg.style.height = "100%";
          carouselImg.style.objectFit = "cover";
          carouselImg.style.display = "block";

          let currentImageIndex = 0;

          function updateCarouselImage() {
            carouselImg.src = project.carouselImages[currentImageIndex];
            carouselImg.alt = `${project.title} - Image ${
              currentImageIndex + 1
            }`;
          }

          updateCarouselImage();

          const prevButton = document.createElement("button");
          prevButton.innerHTML = "&#8249;";
          prevButton.style.position = "static";
          prevButton.style.backgroundColor = "transparent";
          prevButton.style.color = "black";
          prevButton.style.border = "none";
          prevButton.style.borderRadius = "0";
          prevButton.style.width = "30px";
          prevButton.style.height = "30px";
          prevButton.style.fontSize = "28px";
          prevButton.style.cursor = "pointer";
          prevButton.style.flexShrink = "0";
          prevButton.style.transition = "color 0.3s ease";
          prevButton.style.fontWeight = "bold";

          const nextButton = document.createElement("button");
          nextButton.innerHTML = "&#8250;";
          nextButton.style.position = "static";
          nextButton.style.backgroundColor = "transparent";
          nextButton.style.color = "black";
          nextButton.style.border = "none";
          nextButton.style.borderRadius = "0";
          nextButton.style.width = "30px";
          nextButton.style.height = "30px";
          nextButton.style.fontSize = "28px";
          nextButton.style.cursor = "pointer";
          nextButton.style.flexShrink = "0";
          nextButton.style.transition = "color 0.3s ease";
          nextButton.style.fontWeight = "bold";

          prevButton.addEventListener("mouseenter", () => {
            prevButton.style.color = "rgba(0, 0, 0, 0.6)";
          });
          prevButton.addEventListener("mouseleave", () => {
            prevButton.style.color = "black";
          });

          nextButton.addEventListener("mouseenter", () => {
            nextButton.style.color = "rgba(0, 0, 0, 0.6)";
          });
          nextButton.addEventListener("mouseleave", () => {
            nextButton.style.color = "black";
          });

          prevButton.addEventListener("click", function (e) {
            e.stopPropagation();
            currentImageIndex =
              (currentImageIndex - 1 + project.carouselImages.length) %
              project.carouselImages.length;
            updateCarouselImage();
          });

          nextButton.addEventListener("click", function (e) {
            e.stopPropagation();
            currentImageIndex =
              (currentImageIndex + 1) % project.carouselImages.length;
            updateCarouselImage();
          });

          const indicatorsContainer = document.createElement("div");
          indicatorsContainer.style.position = "absolute";
          indicatorsContainer.style.bottom = "15px";
          indicatorsContainer.style.left = "50%";
          indicatorsContainer.style.transform = "translateX(-50%)";
          indicatorsContainer.style.display = "flex";
          indicatorsContainer.style.gap = "10px";

          project.carouselImages.forEach((_, index) => {
            const indicator = document.createElement("div");
            indicator.style.width = "12px";
            indicator.style.height = "12px";
            indicator.style.borderRadius = "50%";
            indicator.style.backgroundColor =
              index === 0 ? "white" : "rgba(255, 255, 255, 0.5)";
            indicator.style.cursor = "pointer";
            indicator.style.transition = "background-color 0.3s ease";

            indicator.addEventListener("click", function (e) {
              e.stopPropagation();
              currentImageIndex = index;
              updateCarouselImage();
              indicatorsContainer.querySelectorAll("div").forEach((dot, i) => {
                dot.style.backgroundColor =
                  i === index ? "white" : "rgba(255, 255, 255, 0.5)";
              });
            });

            indicatorsContainer.appendChild(indicator);
          });

          const originalUpdateCarouselImage = updateCarouselImage;
          updateCarouselImage = function () {
            originalUpdateCarouselImage();
            indicatorsContainer.querySelectorAll("div").forEach((dot, i) => {
              dot.style.backgroundColor =
                i === currentImageIndex ? "white" : "rgba(255, 255, 255, 0.5)";
            });
          };

          imageContainer.appendChild(carouselImg);
          imageContainer.appendChild(indicatorsContainer);
          carouselContainer.appendChild(prevButton);
          carouselContainer.appendChild(imageContainer);
          carouselContainer.appendChild(nextButton);

          modalImageContainer.appendChild(carouselContainer);

          carouselImg.onerror = function () {
            if (currentImageIndex < project.carouselImages.length - 1) {
              currentImageIndex++;
              updateCarouselImage();
            } else {
              modalImageContainer.innerHTML = "";
              modalImageContainer.textContent = project.emoji;
              modalImageContainer.style.fontSize = "4rem";
              modalImageContainer.style.color = "white";
              modalImageContainer.classList.add("emoji-fallback");
            }
          };
        } else {
          const img = document.createElement("img");
          img.src = project.image;
          img.alt = project.title;

          img.onerror = function () {
            modalImageContainer.innerHTML = "";
            modalImageContainer.textContent = project.emoji;
            modalImageContainer.style.fontSize = "4rem";
            modalImageContainer.style.color = "white";
            modalImageContainer.classList.add("emoji-fallback");
          };

          modalImageContainer.appendChild(img);
        }

        document.getElementById("modal-extra-content").innerHTML =
          project.details;

        const demoLink = document.getElementById("modal-demo-link");

        if (project.demoLink) {
          demoLink.href = project.demoLink;
          demoLink.style.display = "inline-block";
        } else {
          demoLink.style.display = "none";
        }

        // Populate tags
        const tagsContainer = document.getElementById("modal-tags");
        tagsContainer.innerHTML = "";
        project.tags.forEach((tag) => {
          const tagElement = document.createElement("span");
          tagElement.classList.add("project-tag");
          tagElement.textContent = tag;
          tagsContainer.appendChild(tagElement);
        });

        modal.style.display = "block";
        document.body.style.overflow = "hidden";
      }
    });
  });

  modalClose.addEventListener("click", function () {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.style.display === "block") {
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  });
});
