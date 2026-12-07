
document.addEventListener("DOMContentLoaded", () => {

  const cover = document.getElementById("cover");
  const invitation = document.getElementById("invitation");
  const envelope = document.getElementById("envelope");

  const openButton = document.getElementById("openButton");
  const backButton = document.getElementById("backButton");

  const music = document.getElementById("music");
  const musicButton = document.getElementById("musicButton");
  const musicText = document.getElementById("musicText");

  let opening = false;
  let opened = false;

  // COMPROBAR ELEMENTOS
  if (
    !cover ||
    !invitation ||
    !envelope ||
    !openButton ||
    !backButton
  ) {
    console.error("No se encontraron los elementos principales.");
    return;
  }

  // ESTADO INICIAL
  cover.style.display = "grid";
  invitation.classList.add("hidden");
  invitation.style.display = "none";

  // ACTUALIZAR BOTÓN DE MÚSICA
  function updateMusicButton() {

    if (!music || !musicButton || !musicText) return;

    if (music.paused) {
      musicText.textContent = "ACTIVAR MÚSICA";
      musicButton.setAttribute("aria-label", "Activar música");
    } else {
      musicText.textContent = "MÚSICA ACTIVADA";
      musicButton.setAttribute("aria-label", "Desactivar música");
    }
  }

  // ABRIR INVITACIÓN
  openButton.addEventListener("click", async (event) => {

    event.preventDefault();

    if (opening || opened) return;

    opening = true;
    openButton.disabled = true;

    // INICIAR MÚSICA
    if (music) {
      music.volume = 0.65;

      try {
        await music.play();
      } catch (error) {
        console.warn("No se pudo iniciar la música:", error);
      }

      updateMusicButton();
    }

    // ANIMAR SOBRE
    envelope.classList.add("open");

    // MOSTRAR INVITACIÓN
    setTimeout(() => {

      cover.style.display = "none";

      invitation.classList.remove("hidden");
      invitation.style.display = "flex";

      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

      opened = true;
      opening = false;

    }, 1100);

  });

  // VOLVER A PORTADA
  backButton.addEventListener("click", (event) => {

    event.preventDefault();

    if (!opened) return;

    invitation.classList.add("hidden");
    invitation.style.display = "none";

    cover.style.display = "grid";

    envelope.classList.remove("open");

    openButton.disabled = false;

    opened = false;
    opening = false;

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

  });

  // BOTÓN DE MÚSICA INDEPENDIENTE
  if (music && musicButton && musicText) {

    musicButton.addEventListener("click", async (event) => {

      event.preventDefault();

      if (music.paused) {

        try {
          await music.play();
        } catch (error) {
          console.error("Error al reproducir la música:", error);
          musicText.textContent = "NO SE PUDO REPRODUCIR";
          return;
        }

      } else {

        music.pause();

      }

      updateMusicButton();

    });

    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    updateMusicButton();
  }

  console.log("Invitación de graduación lista.");

});
