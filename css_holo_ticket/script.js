const ticketContainer = document.querySelector('.ticket__container');
const ticket = document.querySelector('.ticket');

function onTicketPointerMove(event) {
  const ticketContainerClientRect = ticketContainer.getBoundingClientRect();

	// Position of pointer relative to ticket dimensions in %
	// Formula : (pointerPosition - ticketPosition) / ticketSize * 100
  const pointerPos = {
    x: ((event.clientX - ticketContainerClientRect.x) / ticketContainerClientRect.width) * 100,
    y: ((event.clientY - ticketContainerClientRect.y) / ticketContainerClientRect.height) * 100,
  }

  // Same as above but relative to the ticket's center
  const pointerFromCenter = {
    x: pointerPos.x - 50,
    y: pointerPos.y - 50,
  }

  // Angle of the card relative to pointer position
  const angleRatio = 0.4; // adjust this value to change how much rotation is affected by pointer position
  const ticketRotation = {
    x: pointerFromCenter.x * angleRatio,
    y: pointerFromCenter.y * angleRatio,
  }
  // console.log(ticketRotation)

	// Set css custom properties with these values
	ticketContainer.style.setProperty('--pointer-x', `${pointerPos.x}%`);
	ticketContainer.style.setProperty('--pointer-y', `${pointerPos.y}%`);
	ticketContainer.style.setProperty('--rotation-x', `${ticketRotation.y}deg`);
	ticketContainer.style.setProperty('--rotation-y', `${-ticketRotation.x}deg`);
}

ticketContainer.addEventListener('pointermove', onTicketPointerMove);
