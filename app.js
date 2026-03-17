const btn = document.getElementById('btn');

btn.addEventListener('click', (e) => {
	if(e.button === 1){
		btn.style.backgroundColor='red';
	}
	else{
				btn.style.backgroundColor='blue';

	}
})