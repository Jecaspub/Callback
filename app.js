function validarNumero(callback) {
	const entrada = prompt("Ingresa un número:");

	if (entrada === null) {
		callback(false, entrada);
		return;
	}

	const valorLimpio = entrada.trim();
	const numero = Number(valorLimpio);
	const esNumeroValido = valorLimpio !== "" && Number.isFinite(numero);

	callback(esNumeroValido, entrada);
}

function mostrarResultadoValidacion(esValido, valorIngresado) {
	if (esValido) {
		console.log(`✅ "${valorIngresado}" es un número válido.`);
		alert("El número es válido");
	} else {
		console.log("Esto NO es un número válido.");
		alert("Esto NO es un número válido.");
	}

	setTimeout(function () {
		validarNumero(mostrarResultadoValidacion);
	}, 0);
}
validarNumero(mostrarResultadoValidacion);
