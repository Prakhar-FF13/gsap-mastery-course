gsap.to(".card", {
    opacity: 1,
    scale: 1,
    duration: 1,
    onComplete: () => {
        gsap.to(".card", {
            y: -20,
            repeat: -1,
            yoyo: true, // come back and forth
            duration: 0.5,
        })
        gsap.to(".card", {
            boxShadow: "0 20px 80px rgba(29, 209, 161, 0.6)",
            duration: 1,
            yoyo: true,
            repeat: -1,
        })
    }
})