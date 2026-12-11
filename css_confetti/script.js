const $confettiBtn = document.querySelector('.confetti');

$confettiBtn.addEventListener('click', () => {
	// remove class if already active, allows to click again before end of animation
	if ($confettiBtn.classList.contains('active')) {
		$confettiBtn.classList.remove('active');
	}

	// small delay to allow confetti styles to reset when removing class
	setTimeout(() => {
		$confettiBtn.classList.add('active');
	}, 10);
})
