let dni = '';
let fechaISO ='';
let info={};
let contacto={};
let datosInscripcion={};
let gct={};
let gctg={};




let formularioContacto=`


<div class="mensaje">
            <h2 class="icon">☎️</h2>
            <h1>Ya casi estamos <?php echo $datos['nombre'];?>!</h1>
            <h3>Completá los datos de contacto...</h3>
            
        </div>


        
        <section class="form" id="contact">
            <form class="form__form" id="contactForm2">
                <div class="form__input-container">
                    <label>Telefono
                    <input type="tel" id="telefono" name="telefono" placeholder="Caracteristica (sin 0) y numero (sin 15)" required>
                        </label>
                </div>
    <br>
                <div class="form__input-container">
                    <label>Correo electronico
                    <input type="email" id="mail" name="mail" placeholder="Ingresa tu e-mail" required>
                        </label>
                </div>        
                <div class="form__input-container">
                    <input type="submit" value="Siguiente" class="button" id='siguienteContacto'>
                </div>
            </form>
        </section>`
;



//const main=document.querySelector('.main');
async function consultarInscripcion(dni, trfCode=null,trfGrupo=null,trfEstado=null,trfImporte=null) {

    try {
        
    const params = new URLSearchParams();
    params.append('dni', dni);

    const response = await fetch('https://www.trialapaz.com.ar/tlp/inscripcion2.php', {
    method: 'POST',
    body: params

});

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        // respuesta como texto
        const responseText = await response.text();
        
        // parsear respuesta a JSON
        const data = JSON.parse(responseText);

        //  según el estado de la respuesta...
        switch(data.estado) {
            case 'inscripto':
                localStorage.setItem('tlpID', data.info);
                window.location.href='index.html'

                break;
                
            case 'inscribir':
            let sexo='';
            let selelectSexo='';
            let mensaje='';
            if (data.info){ 
                mensaje=`<div class="mensaje">
            <h2 class="icon">🧐</h2>
            <h1>Tenemos algunos datos almacenados.</h1>
            <h3>Verificá que todo este correcto...</h3></div>`;
                if (data.info.sexo) {sexo=data.info.sexo} 

                if (sexo=='VARON'){

                selectSexo=`       <select name="sexo" required>
                              <option value='' disabled>SELECCIONAR</option>
                            <option value="VARON" selected>VARON</option>
                            <option value="MUJER">MUJER</option>
                        </select>`;



                }

                     if (sexo=='MUJER'){

                selectSexo=`       <select name="sexo" required>
                              <option value='' disabled>SELECCIONAR</option>
                            <option value="VARON">VARON</option>
                            <option value="MUJER" SELECTED>MUJER</option>
                        </select>`;



                }




                let nac = data.info.nac; 

                let [dia, mes, anio] = nac.split('/');

                // completar con 0 si tienen un solo dígito
                dia = dia.padStart(2, '0');
                mes = mes.padStart(2, '0');
                fechaISO = `${anio}-${mes}-${dia}`
              
            }
            

            else{

                mensaje=`
                <div class="mensaje">
            <h2 class="icon">✏️</h2>
            <h1>Datos personales</h1>
            <h3>A continuación, completá todos los campos...</h3>

        </div>`;
                selectSexo=`       <select name="sexo" required>
                              <option value='' disabled selected>SELECCIONAR</option>
                            <option value="VARON">VARON</option>
                            <option value="MUJER">MUJER</option>
                        </select>`;


            }





main.innerHTML=` ${mensaje} <section class="form" id="contact">
            <form class="form__form" id="contactForm" >
                <div class="form__input-container">
                    <label>Nombre
                    <input type="text" id="nombreInput" name="nombre" placeholder="Ingresa tu nombre" value="${data.info?.nombre || ''}" required>
                        </label>
                </div>

                <div class="form__input-container">
                    <label>Apellido
                    <input type="text" id="apellidoInput" name="apellido" placeholder="Ingresa tu apellido" value="${data.info?.apellido || '' }" required>
                        </label>
                </div>

                <div class="form__input-container">
                    <label>Documento
                    <input type="text" id="dniInput" name="dni" placeholder="Ingresa tu dni aquí" value="${dni}" readonly>
                        </label>
                </div>

                <div class="form__input-container">
                    <label>Sexo
                       ${selectSexo}
                    </label>
                </div>

                <div class="form__input-container">
                    <label>F.Nacimiento
                    <input type="date" id="nacInput" name="nac" min="1939-01-01" max="2023-12-31" value="${fechaISO}" required>
                        </label>
                </div>

                <div class="form__input-container">
                    <label>Ciudad
                    <input type="text" id="ciudadInput" name="ciudad" placeholder="Ingresa tu ciudad" value="${data.info?.ciudad || '' }" required>
                        </label>
                </div>

                <div class="form__input-container">
                    <label>Provincia
                    <input type="text" id="provinciaInput" name="provincia" placeholder="Ingresa provincia" value="${data.info?.provincia || '' }" required>
                        </label>
                </div>

                <div class="form__input-container">
                    <label>Pais
                    <input type="text" id="paisInput" name="pais" placeholder="Ingresa pais" value="${data.info?.pais || ''}" required>

                </label>
                </div>
                <input type="hidden" id="trfCode" name="trfCode" value="${trfCode || null}">
                <input type="hidden" id="trfGrupo" name="trfGrupo" value="${trfGrupo || null}">
                <input type="hidden" id="trfEstado" name="trfEstado" value="${trfEstado || null}">
                <input type="hidden" id="trfImporte" name="trfImporte" value="${trfImporte || null}">

                <div class="form__input-container">
                    <input type="submit" value="Siguiente" class="button" id='siguienteForm'>
                </div>
            </form>
            <div id="error-message" class="error-message">⚠️ Ingresa solo texto</div>
        </section>`;



                break;
                
            case 'cerrado':

                
                main.innerHTML=`
                <div class="error">
                <h2 class='emoji'>🥺</h2> <h3>${data.mensaje}</h3>
                </div>`;

                break;
                
            default:
                alert(`Estado desconocido: ${data.estado}\n\nMensaje: ${data.mensaje || 'Sin mensaje'}`);
        }
        
        return data;
        
    } catch (error) {
        console.error('Error al consultar inscripción:', error);
        alert('Error al consultar el estado de inscripción');
        throw error;
    }
}

// Event listener para el formulario de inscripcion
document.addEventListener('DOMContentLoaded', function() {
    // Delegación de eventos - funciona incluso si el elemento se agrega después
    document.addEventListener('submit', function(event) {
        if (event.target.id === 'contactForm') {
            event.preventDefault();
            
            // Obtener el DNI del formulario
            dni = document.getElementById('dniInput').value;
            siguiente = document.getElementById('siguiente');
            // Validar que se haya ingresado un DNI
            if (!dni || dni.trim() === '') {
                alert('Por favor ingrese su DNI');
                return;
            }
            siguiente.value='⏳ Cargando...'
            siguiente.disabled = true;
            // Consultar el estado de inscripción
            consultarInscripcion(dni);
        }
    });
});

// Escuchar cuando se hace click en el botón "Siguiente"
document.addEventListener("click", function (event) {
    if (event.target && event.target.id === "siguienteForm") {
        event.preventDefault(); // evitar que el form se envíe
        
        const form = document.getElementById("contactForm");
        const formData = new FormData(form);
        
        // Convertir los datos a un objeto y mostrar en consola
        formData.forEach((value, key) => {
            info[key] = value;
        });



      




        main.innerHTML=formularioContacto;

// Validar que solo se ingresen números
document.getElementById('telefono').addEventListener('input', function (event) {
    this.value = this.value.replace(/[^0-9]/g, '');
});

    }
});



// Escuchar el submit del segundo formulario contacto-> grupos
document.addEventListener("submit", function (event) {
    if (event.target && event.target.id === "contactForm2") {
        event.preventDefault();

        const form2 = document.getElementById("contactForm2");
        const formData2 = new FormData(form2);

        formData2.forEach((value, key) => {
            contacto[key] = value; 
        });
  
        const siguienteContacto = document.getElementById('siguienteContacto');
        siguienteContacto.value='⏳ Cargando...'
        siguienteContacto.disabled = true;
  
        datosInscripcion = {...info, ...contacto};
       // console.log(datosInscripcion);
            
        
        




        // fetch para obtener grupos, talles y categorias:

                                fetch("https://www.trialapaz.com.ar/tlp/grupos.php")
                        .then(response => {
                            if (!response.ok) {
                            throw new Error("Error en la petición: " + response.status);
                            }
                            return response.json(); // si el archivo devuelve JSON
                            // return response.text(); // si devuelve texto/HTML
                        })
                        .then(data => {
                            gct=data;


                            formFinal=`<div class="mensaje">
            <h2 class="icon">😁</h2>
            <h1>${datosInscripcion.nombre}: ultimo paso!</h1>
            <h3>Seleccioná estas ultimas opciones y damos por finalizado tu registro...</h3>
            
        </div>


        
        <section class="form" id="contact">
            <form class="form__form" id="contactForm3" >
            <div class="form__input-container">
                   
                    <label>Modalidad
                       <select name="modalidad" id="modalidad" required>
                     <option value="" disabled selected>SELECCIONAR</option>
                    </select>
                    </label>
                   
                    <div id="categoria-message" class="categoria-message"></div>

                </div>


            <br>


            <div class="form__input-container">
                    <label>Talle de remera
                        <select name="talle" required id='talle'>
                            <option value='' disabled selected>SELECCIONAR</option>
                            
                          
                        </select>
                    </label>
                </div><br>
            
                <div class="form__input-container">
                    <label>Grupo de entrenamiento / Club / Equipo
                    <input type="text" id="equipo" name="equipo" oninput="validateText(this)">
                        </label>
                </div>

    

                <input type="hidden" id="categoria" name="categoria"  required>
                <input type="hidden" id="modhidden" name="modhidden"  required>
        
                
                <div class="form__input-container">
                    <input type="submit" value="Finalizar" id='boton' class="button">
                </div>
            </form>
        </section>`;

                            main.innerHTML=formFinal; // inyecto form final en main
                           let trfGrupo=datosInscripcion.trfGrupo;
let grupoBuscado = null;

  if (trfGrupo!='null'){
                           grupoBuscado = gct.gruposTodos.find(
    g => g.distancia === trfGrupo
);
  }
  console.log(grupoBuscado)


                               const modalidad = document.getElementById("modalidad");
                                const selectTalle = document.getElementById("talle");
                                let edad;
                                
                                    // Recorro los grupos del JSON
                                    gct.grupos.forEach(grupo => {
                                    const option = document.createElement("option");
                                    if (grupoBuscado){
                                        option.value = grupoBuscado.id;                  // id del grupo
                                        option.textContent = grupoBuscado.distancia;    // texto visible
                                        option.className = grupoBuscado.costo + " " + grupoBuscado.fechafin;

                                    }else {
                                   option.value = grupo.id;                  // id del grupo
                                   option.textContent = grupo.distancia;    // texto visible
                                    option.className = grupo.costo + " " + grupo.fechafin; // clases como en PHP
                                    }
    
    
    
                                    modalidad.appendChild(option);
                                    });

                                       
//alert(datosInscripcion.trfGrupo)

                                    // --- Escuchamos cambios en modalidad ---
    modalidad.addEventListener("change", () => {
        
          const selectedId = modalidad.value;
          const seleccionado = modalidad.options[modalidad.selectedIndex];
          const selectedText = seleccionado.text;
          const displayCat = document.getElementById('categoria-message');
          let categoria;

              const categhidden=document.getElementById('categoria');
    const modhidden=document.getElementById('modhidden');
           let  precio = seleccionado.classList[0];
        const vencimiento = seleccionado.classList[1];

       
        const fecha = datosInscripcion.nac.split('-')[0];

        edad= gct.computable[0].computable-fecha;

         categoria = gct.categorias.find(cat => 
    cat.grupo === selectedId &&
    cat.sexo === datosInscripcion.sexo &&
    Number(cat.inferior) <= edad &&
    Number(cat.superior) >= edad
);

if (categoria){
   
         displayCat.classList.add('categoria-ok');
            displayCat.classList.remove('categoria-error');
            displayCat.style.display = 'block';
            displayCat.innerHTML  = `<div class="categoria">✅ Categoria asignada:</div><div class="assigned"> ${selectedText} ${categoria.nombre}</div><div class="prices"><strong>Precio de inscripcion:</strong><br> <span class="precio">$${precio}</span><br><span class="vencimiento">Hasta el ${vencimiento} o hasta agotar cupo, lo que ocurra primero</span></div>`;
            
            if (datosInscripcion.trfGrupo){
                const prices=document.querySelector('.prices');
                prices.style.display='none';
            }
            
            categhidden.value=categoria.nombre;
            modhidden.value=selectedText;
            boton.value = "Finalizar";       




} else {  displayCat.classList.add('categoria-error');
            displayCat.classList.remove('categoria-ok');
            displayCat.style.display = 'block';
            displayCat.textContent = "⚠️ Edad no contemplada para la modalidad seleccionada";
            boton.value = "⚠️";       


}



  
      
      // Limpiamos talles anteriores
      selectTalle.innerHTML = '<option value="" disabled selected>SELECCIONAR</option>';

      // Filtramos talles según obs
      const tallesFiltrados = gct.talles.filter(t => {
        if (!t.obs) return true; // si no hay obs, incluimos
        if (selectedText.toUpperCase() === "INFANTILES") return t.obs.toUpperCase() === "INFANTIL";
        else return t.obs.toUpperCase() !== "INFANTIL";
      });

      // Creamos las opciones filtradas
      tallesFiltrados.forEach(t => {
        const option = document.createElement("option");
        option.value = t.talle;
        option.textContent = t.talle;
        selectTalle.appendChild(option);
      });
    });






                        })
                        .catch(error => {
                            console.error("Hubo un problema:", error);
                        });


    }
});


function validateText(input) {
    input.value = input.value.replace(/[^a-zA-Z\s]/g, '');
}





document.addEventListener("submit", function (event) {
    if (event.target && event.target.id === "contactForm3") {
        event.preventDefault();

        const boton = event.target.querySelector('button[type="submit"], input[type="submit"]');
        if (boton) {boton.value = '⏳ Guardando...';
            boton.disabled = true;
        }   

        const form3 = document.getElementById("contactForm3");
        const formData3 = new FormData(form3);

        formData3.forEach((value, key) => {
            gctg[key] = value; 
        });
  

        datosInscripcion = { ...datosInscripcion, ...gctg };
        console.log(datosInscripcion);

        // 👉 Enviar al servidor
        fetch("https://www.trialapaz.com.ar/tlp/guardar.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json", 
            },
            body: JSON.stringify(datosInscripcion)
        })
        .then(response => response.json()) 
        .then(data => {
            if (boton) boton.value = '✔ Guardado';
            localStorage.setItem('tlpID', data.dniencriptado);
            window.location.href='index.html'
        })
        .catch(error => {
            console.error("❌ Error al enviar:", error);
            if (boton) boton.value = '⚠ Error';
        });
    }
});
