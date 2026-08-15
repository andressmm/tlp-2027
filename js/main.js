// leyenda "Cargando" que se mostrara mieentras se hace el fetch
const loading = document.getElementById('loading'); 



// mensajes y botones de info en caso de no estar logueado el usuario
const portada = document.querySelector('.portada');
const main=document.querySelector('main');

const masfacil=`<div class="info__grupos">
                <div class="info__grupos-titulo">          
                Más facil ❤️
                </div>
                <div class="content">
                    <p>Guardamos tu documento temporalmente para que puedas realizar distintas acciones de manera mas rapida
                        y sencilla  (pago de inscripcion, carga de certificado medico, firma de deslinde, cambio de modalidad/distancia, transferencia de inscripcion).<br> Cada vez que vayas a la <span class="resaltado">portada</span> de este sitio web verás las distintas opciones sin necesidad de cargar ningun dato.
                    </p>
                
                </div>
            </div>    
`;


// div pago en verificacion
const verificando=`
         <div class="info__grupos datos_insc">
                                                            <div class="info__grupos-titulo">          
                                                                Recibimos tu comprobante y lo estamos verificando! 🔍
                                                            </div>
                                                            <div class="content">
                                                                <p>Un operador está revisando que todo está OK. Puede demorar algun tiempo. Una vez verificado el pago se habilitaran automaticamente las siguientes opciones:</p>
                                                                            <ul class="opcpago">
                                                                                <li>Impresion de deslinde o firma digital</li>
                                                                                <li>Carga de certificado medico</li>
                                                                                <li>Cambio de modalidad/distancia</li>
                                                                                <li>Transferencia de inscripcion a otra persona (si no podes participar)</li>
                                                                                <li>Pago del saldo si optaste por cuotas</li>                       
                                                                                <li>Contactarte directamente con la organizacion</li>                       
                                                                                
                                                                                </ul> 
                                                                                
                                                                </div>
                                                        </div>    
            


            `;





// funcion que muestra los elementos de portada sin logueo
const mostrarElementos = () => {
    loading.style.display = 'none';
    portada.style.display = 'block';
    
    
};


// funcion si esta logueado el user, muestro los datos
mostrarInfo=()=>{
        loading.style.display = 'none';

    //console.log(datos[0])
    let sexo;
    let estado;
    let certificado;
    let deslinde;
   

    // verifico el sexo para el saludo y el estado de la inscripcion...
    let color;
    if (datos[0].sexo==="VARON"){ sexo="o";}else {sexo="a"; }
    if (datos[0].estado==="0"){ estado="⚠️ PENDIENTE DE PAGO"; color='red';}
    if (datos[0].estado==="1"){ estado="✅"; color='green';}
    if (datos[0].estado==="9"){ estado="VERIFICANDO EL PAGO"; color='#D3840C'; }
    if (datos[0].estado==="8"){ estado="ANTICIPO PAGADO"; color='blue';}

    // si campolibre esta vacio, muestro X. Si deslinde=no, muestro x
    if (!datos[0].campolibre){ certificado="❌";} else { certificado='✅';}
    if (datos[0].deslinde==="no"){ deslinde="❌";} else { deslinde='✅';}



    // creo elementos y cargo al DOM -> main

    const h3 = document.createElement('h3');
    h3.classList.add('saludo');
    h3.innerHTML = `Bienvenid${sexo}, que bueno verte de nuevo <span class="nombre">${datos[0].nombre} ${datos[0].apellido}</span> 😊`;
    const info = document.createElement('div');
    info.classList.add('infoinscripciones');   


     main.appendChild(h3);
     main.appendChild(info);

    let certifydeslinde;
    if (datos[0].estado!="0" && datos[0].estado!=9){
         certifydeslinde=`                    <div class="oc">
                        <p><span class="resaltado">Certificado medico cargado:</span> <span class="certificado">${certificado}</span></p>
                        <p><span class="resaltado">Deslinde firmado:</span> <span class="deslinde">${deslinde}</span></p>
                    </div>   `;
    }else { certifydeslinde='';}

    let importeFinanciado= datos[0].financiado;
    let deuda;

    /*    if (datos[0].descuento==="1"){
                    importeFinanciado= Math.round(importeFinanciado*0.7);
        }*/
    deuda = Math.round(importeFinanciado) - datos[0].importe;



            let dni=datos[0].dni;

                fetch("https://trialapaz.com.ar/php/descuentos2.php")
  .then(res => res.json())
  .then(descuentos => {

    if (descuentos.includes(dni)) {
         importeFin=Math.round(importeFinanciado*0.7)    ;
         deuda = Math.round(importeFin) - datos[0].importe
         console.log("total financiado: ",importeFin )
         console.log("deuda",deuda)
         importeFinanciado=importeFin;
                   // precio=precio*0.7;
                           // leyendaDescuento=`<br><span class="pendiente">⚠️ Los precios mencionados ya incluyen descuento aplicado del 30% por Estandar edición 2025. Esta inscripcion no es transferible. El descuento es valido solo para edicion 2026</span><br>`;
      //  console.log("total en 1 pago: ",precio);
      console.log("DNI con descuento ✅");
      document.querySelector('.totalFinanciado').textContent = `$ ${importeFinanciado}`; // Actualiza el precio en el HTML.
            document.querySelector('.pendiente').textContent = `SALDO PENDIENTE: $ ${deuda}`; // Actualiza el precio en el HTML

        document.querySelector('.deuda').textContent=`$ ${deuda}`;
        //        document.querySelector('#valcuota2').textContent=Math.round(financiado/datos[0].cuotas);
          //      document.querySelector('#leyendaDescuento').innerHTML=leyendaDescuento;

    } else {
     // console.log("No tiene descuento ❌");
    }
  });




    // div donde se cargaran los elementos post logueo....
    //const info = document.querySelector('.infoinscripciones');
    let tarjetas;
    


    tarjetas=`   
<div class="insc_container"> 

            <div class="info__grupos infoInsc">
                <div class="info__grupos-titulo">          
                    Info de tu inscripción 📝
                </div>
                <div class="content">
                    <p><span class="resaltado">Participante:</span> ${datos[0].nombre} ${datos[0].apellido} [${datos[0].grupo}]</p>
                                <input type='hidden' id='idcode' value='${datos[0].id}'>
                                <input type='hidden' id='comput' value='${datos[0].computable}'>

                    <p><span class="resaltado">Estado inscripcion:</span> <span class="pago" style='color:${color};'>${estado}</span></p>
                    ${certifydeslinde}
                        </div>
                    
                <div class="content"><p><span class="resaltado">🚫<a href='#' onclick='cerrar();'> <span class='subrayado'>[Cerrar Sesión]</span></span> Podrás volver a loguearte ingresando tu DNI en la opcion 'inscripcion'</a>  </p>

                    </div>
            </div>    
`;

//loading.style.display="none";
// si el estado es pago muestro las opciones para deslinde, firma digital, certificado medico, transferencia de inscripcion y cambio de distancia
if (datos[0].estado==="1" || datos[0].estado==="8" ){
//console.log(datos[0]);    
let deslinde=`<details name="desp">
            <summary>
         
                    Deslinde/Formulario inscripcion 📑
        </summary>
                <div class="content">
                    <p>Deberas presentar este documento impreso al momento de retirar tu kit, o bien, firmarlo digitalmente.</p>
                    <p>🖨️ <a href='https://www.encarrera.com.ar/pdf/deslinde.php?i=${datos[0].id2}' target='_blank'><span class='subrayado'>Imprimilo haciendo click aqui</span></a></p>
                    <p>✒️ <span class='subrayado' id='abrirDialogFirma' onclick="mostrarfirma()">Firmar digitalmente</span></p>
                    
            </div> </details>
            `;






            let certificado=`                
             <details name="desp">
            <summary>        Certificado medico 🩺
               </summary> <div class="content">
                    <p>Para poder participar es condición indispensable la presentación de un certificado medico donde conste tu aptitud fisica para realizar deportes. Debe tener una antiguedad maxima de 6 meses.</p>
                    <p>✅ <span class='subrayado' id='cargacm' onclick="mostrarDialogo()">Cargalo haciendo click aqui</span></p>
                    <p>📄 O bien, presentalo al retirar tu kit</p>
                    </div>
            </details> 
            
                                                                    <dialog id="myDialog">
                                                                        <div class="info__grupos-titulo">          
                                                                                                Cargá tu certificado medico 🩺
                                                                                            </div>
                                                                                            <div class="content">
                                                                                                <p>Subi una foto legible, escaneo o pdf del mismo. </p>
                                                                                                <p>El certificado medico debe tener una antiguedad de maximo 6 meses.</p>
                                                                                                <p>Presiona <span class="resaltado">Seleccionar archivo</span> para buscar y cargar el comprobante. Luego presioná <span class="resaltado">subir archivo</span></p>
                                                                                            
                                                                                            
                                                                                    <section class="form" id="contact">         
                                                                                                <form class="form__form" enctype="multipart/form-data" method="POST">
                                                                                                   <div class="form__input-container">
                                                                                                    <input type="file" id="fileInputcm" accept=".jpg, .jpeg, .png, .pdf" />            
                                                                                                    </div>
                                                                                                    <input type="hidden" name="idcm" id="idcm" value="${datos[0].id}"/>
                                                                                                    <div class="form__input-container">

                                                                                                            <input type="button" class="subir subir2" id="codigo" value="Subir archivo" onclick="subirArchivo('cm');">


                                                                                                    </div>
                                                                            </form>
                                                                            </section>
                                        
                                        
                                        
                                        
                                        
                                        
                                        
                                        
                                        
                                        
                                                                    <p onclick='cerrarDialogo();' class='cerrar_ventana'>Cerrar ventana</p>
                                                                      </dialog>
            
            `;



            const distancias=datos[0].distancias;
     
            const select = document.getElementById('cambiodistancia'); 
            let opciones;

distancias.forEach((dist) => {

    if (dist.distancia !== "INFANTILES (VIERNES)" && dist.distancia !== "ELITE") {
        opciones+=`<option value='${dist.distancia}'>${dist.distancia}</option>`;}
  


});


            
let elite=`
<details name="desp">
<summary class="elite">Cambiar a ELITE 🔝
</summary> <div class="content">
    <p>Desde aqui podrás solicitar el cambio a categoria ELITE.</p>
     <p>👉<a href='https://www.trialapaz.com.ar/elite.pdf' target='_blank'>Consulta aqui la información para el cambio a elite y sus implicancias</a></p>
   
                      <p><div id="estadoElite" class="trfcode"></div></p>

    <div class="form__input-container muestraCode">

                      
<input type="button" class="subir subir2" id="cambioelite" value="CAMBIARME A ELITE" onclick="cambiarElite()">
</div>    </div>    

    </details>

`;










            let cambiodist=`                
            <details name="desp">
           <summary id='cambioDist'>Cambio de modalidad / distancia 🔄
              </summary> <div class="content">
                   <p>Hasta el 15/12/2024 podrás cambiar la modalidad / distancia en la que participas.</p>
                   <p>Tu modalidad actual: <span class="resaltado">${datos[0].grupo}</span></p>
                   <p>Tu categoria actual: <span class="resaltado">${datos[0].categoria}</span></p>
                   <p>Quiero cambiar a...
                   <select id="selectchangedst" name='cambiodistancia' style="border:1px solid #48e;">
                                                <option value='' disabled selected>SELECCIONAR</option>
            ${opciones}
                    </select>
                   </p>
                   
                  <div class="form__input-container muestraCode">

                                    
        <input type="button" class="subir subir2" id='confirmacambio' value="Confirmar cambio" onclick="changedst()">
    </div>        
                   </div>

           </details> `;
     


           let trfins=`                
           <details name="desp" class='trfinscripcion'>
          <summary>Transferir tu inscripción 👤➡️👤
             </summary> <div class="content">
                  <p>Si no podes participar del evento, transferi tu inscripcion a un tercero.</p>
                  <p>La organización no interviene ni tampoco mediará en el intercambio, el cual corre por cuenta exclusiva tuya y de tu reemplazo.</p>
                  <p>En caso de detectar irregularidades, el cupo será dado de baja sin lugar a reclamo alguno, perdiendo ambas partes la posibilidad de participar, y por ende, perdiendo el dinero abonado por la inscripción.</p>
                  <p>Para la transferencia se genera un <span class="resaltado">codigo aleatorio unico asociado a tu inscripción</span>. <br><br>Este codigo, deberás comunicarlo a tu reemplazo quien deberá ingresar a la opcion <span class="resaltado">INSCRIPCION</span> y luego cliquear sobre <span class="resaltado">TENGO UN CODIGO DE TRANSFERENCIA.</span><br><br>Cuando el otro participante se registre con tu codigo, será dada de baja tu inscripción automaticamente.
                  <p><div id="trfcode" class="trfcode"></div></p>
                  <div class="form__input-container muestraCode">

                                    
        <input type="button" class="subir subir2" id="codigotrf" value="Generar código para transferencia" onclick="generarYMostrarCodigo()">
    </div>    </div>    

                  </details> `;






let saldo='';
let dni=datos[0].dni;
if (datos[0].estado==="8"){

    

                fetch("./php/descuentos2.php")
  .then(res => res.json())
  .then(descuentos => {

    if (descuentos.includes(dni)) {
         financiado=Math.round(financiado*0.7);
         console.log("total financiado: ",financiado )
                    precio=precio*0.7;
                            leyendaDescuento=`<br><span class="pendiente">⚠️ Los precios mencionados ya incluyen descuento aplicado del 30% por Estandar edición 2025. Esta inscripcion no es transferible. El descuento es valido solo para edicion 2026</span><br>`;
        console.log("total en 1 pago: ",precio);
      console.log("DNI con descuento ✅");
      //document.querySelector('.trfinscripcion').style.display=none;
      document.querySelector('#price').textContent = precio; // Actualiza el precio en el HTML
        document.querySelector('#valcuota').textContent=Math.round(financiado/datos[0].cuotas);
                document.querySelector('#valcuota2').textContent=Math.round(financiado/datos[0].cuotas);
                document.querySelector('#leyendaDescuento').innerHTML=leyendaDescuento;

    } else {
     // console.log("No tiene descuento ❌");
    }
  });




saldo=

`    
           <details name="desp" class='saldo'>
          <summary class='saldo1' style='color:#fff;
        border-radius:5px;  background: rgba(223, 43, 43, 0.899);'>⚠️<span class='subrayado pendiente'>SALDO PENDIENTE: $ ${deuda}</span>
             </summary> <div class="content">
                  <p>Importe total en cuotas: <span class='resaltado totalFinanciado'>$${importeFinanciado}</p>
                  <p>Anticipo pagado <span class='resaltado'>$${datos[0].importe}</span>.  
                  <p>Saldo a pagar (hasta el ${datos[0].venc2}): <span class='resaltado deuda'>$${deuda}</p>    
                  <p>Luego del vencimiento, se recalculará el saldo de acuerdo al nuevo valor de la inscripcion</p>   
                  
                  </div>    
<div class="content">
     <div class="info__grupos-titulo">          
                    Datos para realizar la transferencia 💵
                </div><p>Realizá una transferencia a la siguiente cuenta bancaria:
                     <ul class="opcpago">
                                <li><span class="resaltado">${datos[0].banco}</span></li>
                                <li><span class="resaltado">Titular:</span> ${datos[0].titular}</li>
                                <li><span class="resaltado">Alias:</span> ${datos[0].alias}</li>
                                <li><span class="resaltado">Cbu:</span> ${datos[0].cbu}</li>
                                <li><span class="resaltado">Cuit:</span> ${datos[0].cuit}</li>                       
                                                      

                                </ul>            
                </div>
                
                 <div class="content">
                    <span class="resaltado">No olvides cargar el comprobante!</span>
                    <p>Si ya hiciste la transferencia <span class="resaltado"> cargá aqui el comprobante</span> asi lo imputamos a tu registro.</p>
                    <p>Cargá una imagen, foto, captura o pdf. El comprobante será revisado por un operador para verificar el pago.</p>
                    <p>Presiona <span class="resaltado">Seleccionar archivo</span> para buscar y cargar el comprobante. Luego presioná <span class="resaltado">subir archivo</span></p>
                  
                  
          <section class="form" id="contact">         
                    <form class="form__form" enctype="multipart/form-data" method="POST">
<div class="form__input-container">
    <input type="file" id="fileInput" accept=".jpg, .jpeg, .png, .pdf" />            
</div>
      <input type="hidden" name="id" id="id" value="${datos[0].id}"/>
<div class="form__input-container">
    <input type="button" class="subir" id='subir' value="Subir archivo" onclick='subirArchivo("saldo");'>
 </div>
</form>
</section>
                    </div>
            



                  </details> `;
}


let firmadigital=`<dialog id="dialogFirma">
    <div class="faq"> 
        <div class="info__grupos infoInsc">
            <div class="info__grupos-titulo">          
                Firmá digitalmente tu deslinde ✒️
            </div>
            <div class="content">
                <p>Firmá el deslinde digitalmente (con el mouse o tu dedo en el panel de firma) y evitá imprimirlo.<br><br>Luego de guardar tu firma, ya no será necesario que imprimas el deslinde.</p>
            </div>
            
            <h2>Panel de firma:</h2>
            <div class="canvas__container">
                <canvas id="canvas"></canvas>
                <div class="form__input-container">
                    <input type='button' id="btnDescargar" class="subir subir2" value="Guardar firma">
                    <input type='button' id="btnLimpiar" class="subir subir2" value="Limpiar panel">
                    <input type='button' id="btnCerrar" class="subir subir2" onclick='cerrarfirma()' value="Cerrar">
                </div>
            </div>
        </div>
    </div>
</dialog>`;

                

                  if (datos[0].grupo==="INFANTILES"){
                    cambiodist='';
                    trfins='';
                    elite='';

                }


                if (datos[0].grupo==="ELITE"){
                    cambiodist='';
                    trfins='';
                    elite='';

                }

               
                if (datos[0].grupo !== "ESTANDAR") {
                    elite = "";
                }

                  if (datos[0].campolibre){certificado='';}
                  if(datos[0].deslinde==='si'){ deslinde='';}
                  //console.log(dni)
tarjetas+=saldo+deslinde+certificado+firmadigital;
                
                fetch("./php/descuentos2.php")
  .then(res => res.json())
  .then(descuentos => {

    if (descuentos.includes(dni) && datos[0].grupo==='ESTANDAR') {
        console.log("NO TIENE POSIBIILDAD DE TRANSF")
        document.querySelector(".trfinscripcion").remove();
    
    } else {
console.log('puede transferir')








        }
  });



            //tarjetas+=saldo+deslinde+certificado+firmadigital; //+elite; //+trfins; //cambiodist
            


           
        }

      
// si cargo comprobante y esta en verificacion, muestro mensaje de que esta en verif
if (datos[0].estado==="9"){ tarjetas+=verificando;
    

}

                // si el estado de la inscripcion es pendiente de pago, muestro los precios, cuenta bancaria y form de carga de comprobante

            if (datos[0].estado==="0"){
                let financiado=datos[0].financiado;
                let precio=datos[0].precio;
                let leyendaDescuento='';
                let valcuota;
                if (datos[0].descuento==="1"){
                    financiado=financiado*0.7;
                    precio=precio*0.7;
                    leyendaDescuento=`<br><span class="pendiente">⚠️ Los precios mencionados ya incluyen descuento aplicado del 30% por Estandar edición 2025. Esta inscripcion no es transferible. El descuento es valido solo para edicion 2026</span><br>`;
                } else {

    let dni=datos[0].dni;

                fetch("./php/descuentos2.php")
  .then(res => res.json())
  .then(descuentos => {

    if (descuentos.includes(dni)) {
         financiado=financiado*0.7;
         console.log("total financiado: ",financiado )
                    precio=precio*0.7;
                            leyendaDescuento=`<br><span class="pendiente">⚠️ Los precios mencionados ya incluyen descuento aplicado del 30% por Estandar edición 2025. Esta inscripcion no es transferible. El descuento es valido solo para edicion 2026</span><br>`;
        console.log("total en 1 pago: ",precio);
      console.log("DNI con descuento ✅");
     console.log('hola'); 
      document.querySelector('#price').textContent = precio; // Actualiza el precio en el HTML

      
        document.querySelector('#valcuota').textContent=Math.round(financiado/datos[0].cuotas);
                document.querySelector('#valcuota2').textContent=Math.round(financiado/datos[0].cuotas);
                document.querySelector('#leyendaDescuento').innerHTML=leyendaDescuento;

    } else {
     // console.log("No tiene descuento ❌");
    }
  });
                }



                //console.log(datos[0])
                 valcuota=Math.round(financiado/datos[0].cuotas)
                tarjetas+=`
             <div class="info__grupos paga">
                <div class="info__grupos-titulo">          
                    Pagá tu inscripcion 💰
                </div>
                <div class="content">   
                        <p><span class="resaltado">En 1 pago:</span> $ <span id='price'>${precio}</span> (vencimiento ${datos[0].venc})</p>
                        <p><span class="resaltado">En 2 cuotas:</span>
                            <ul class="opcpago">
                                <li>1° Pago: $ <span id='valcuota'>${valcuota}</span> hasta el ${datos[0].venc}</li>
                                <li>2° Pago: $ <span id='valcuota2'>${valcuota}</span> hasta el ${datos[0].venc2}</li>
                            </ul> 
                            <span id='leyendaDescuento'>${leyendaDescuento}</span>
                            <br><span class="italica">Luego del ${datos[0].venc}, si no se registran pagos, el registro será dado de baja.</span>
                               <div class="content"> </div>
                        <div class="info__grupos-titulo">          
                    Datos para realizar la transferencia 💵
                </div><p>Realizá una transferencia a la siguiente cuenta bancaria de acuerdo a la modalidad de pago (importe total o valor de cuota):
                     <ul class="opcpago">
                                <li><span class="resaltado">${datos[0].banco}</span></li>
                                <li><span class="resaltado">Titular:</span> ${datos[0].titular}</li>
                                <li><span class="resaltado">Alias:</span> ${datos[0].alias}</li>
                                <li><span class="resaltado">Cbu:</span> ${datos[0].cbu}</li>
                                <li><span class="resaltado">Cuit:</span> ${datos[0].cuit}</li>                       
                                </ul>            
                
                
                </div>

            </div>    


                
            <div class="info__grupos carga">
                <div class="info__grupos-titulo">          
                    Cargá el comprobante  🧾
                </div>
                <div class="content">
                    <span class="resaltado">No olvides cargar el comprobante!</span>
                    <p>Si ya hiciste la transferencia <span class="resaltado"> cargá aqui el comprobante</span> asi lo imputamos a tu registro.</p>
                    <p>Cargá una imagen, foto, captura o pdf. El comprobante será revisado por un operador para verificar el pago.</p>
                    <p>Presiona <span class="resaltado">Seleccionar archivo</span> para buscar y cargar el comprobante. Luego presioná <span class="resaltado">subir archivo</span></p>
                  
                  
          <section class="form" id="contact">         
                    <form class="form__form" enctype="multipart/form-data" method="POST">
<div class="form__input-container">
    <input type="file" id="fileInput" accept=".jpg, .jpeg, .png, .pdf" />            
</div>
      <input type="hidden" name="id" id="id" value="${datos[0].id}"/>
<div class="form__input-container">
    <input type="button" class="subir" id='subir' value="Subir archivo" onclick='subirArchivo("comprobante");'>
 </div>
</form>
</section>
                    </div>
            </div>    
            `;
            //loading.style.display = 'none';

            }

            // cargo las tarjetas del usuario logueado...
            info.innerHTML=tarjetas+masfacil;



            if (datos[0].elite === "2" || datos[0].elite === "1" || datos[0].elite === "3") {

                let estsol=`<span class="resaltado">Solicitud en revision</span>`;
                if (datos[0].elite==="1"){ estsol=`<span class="resaltado">ELITE ACEPTADA✅</span>`;}
                if (datos[0].elite==="3"){ estsol=`<span class="resaltado">ELITE RECHAZADA ❌<br>Conservarás tu categoria original</span>`;}

                document.getElementById('cambioelite').style.display = 'none';
                document.getElementById('estadoElite').innerHTML = estsol;




             }



            if (datos[0].codigotr){
                document.getElementById('codigotrf').style.display = 'none';
                document.getElementById('trfcode').innerHTML = `<span class="resaltado">Código para transferencia: <h2>${datos[0].codigotr}</h2></span>`;

             }
    


            // si el estado es distinto de pendiente, muestro estado de certificado medico y deslinde
            if (datos[0].estado!=="0"){
                const oc=document.querySelector('.oc');
                oc.style.display="block";
            }
            

            // agrega clases que dan color al estado de la inscripcion
            const pago=document.querySelector('.pago');
            if (datos[0].estado==="0"){ pago.classList.add('pendiente');}
            if (datos[0].estado==="1"){ pago.classList.add('inscripto');}
            if (datos[0].estado==="9"){ pago.classList.add('verificacion');}
            if (datos[0].estado==="8"){ pago.classList.add('anticipo');}
    




          

           
       
       
       
       
       













        }  // fin funcion participante encontrado













// Recuperar el valor de 'tlpID' desde localStorage
const tlpID = localStorage.getItem('tlpID');
let datos = []; // array donde se guardaran los datos de la bd
//loading.style.display = 'flex'; // muestro "cargando..."



// si hay algo en LS, hago un fetch para busccar los datos via post

if (tlpID) { 
    
    fetch('https://propesca.com.ar/tlp/ls.php', { //pido los datos a la bd
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'tlpID=' + encodeURIComponent(tlpID) //paso el id almacenado en LS
    })
    .then(response => response.json()) 
    .then(data => {
        datos = data; // si la BD devuelve usuario, guardo los datos en vble datos
        //console.log(datos);
        if (datos.length === 1) {
            mostrarInfo(datos[0]); // llamo a la funcion info y paso los datos para carga de las tarjetas del usuario

            portada.style.display = 'none'; // oculto "cargando..."
            loading.style.display = 'none'; // oculto "cargando..."
            

        } else if (datos.length === 0) {

                // si no devolvio datos la BD muestro la portada
            localStorage.removeItem('tlpID');
            localStorage.removeItem('tlp');

            mostrarElementos();
        }



        
        
    })
    .catch(error => console.error('Error:', error));
} else { // si no hay nada en LS muestro los elementos de la portada... 
    mostrarElementos();
   
}



// FUNCION CERRAR SESION Y ELIMINAR LOCALSTORAGE
const cerrar = () => {
    localStorage.removeItem('tlpID');
    localStorage.removeItem('tlp');

    alert('Sesion Cerrada. Podras volver a loguearte haciendo click en INSCRIPCION');
    window.location.href = 'index.html';

};



// cambiodistancia
const changedst = () => {
    // Obtener el ID del input oculto
    const idcode = document.getElementById('idcode').value;
    const confirmacambio = document.getElementById('confirmacambio');
    confirmacambio.value="Cambiando...⏳";

    const nvadistancia = document.getElementById('selectchangedst').value;
    const comput = document.getElementById('comput').value;

    // Enviar el código y el ID al archivo PHP
    fetch('./src/changedst.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            distancia: nvadistancia,
            idcode: idcode,
            computable: comput
        })
    })
    .then(response => response.text())
    .then(data => {
        console.log('Código enviado con éxito:', data); // Mostrar la respuesta en la consola
        //confirmacambio.value="Modalidad cambiada ✅";
        setTimeout(function() {
            window.location.href = 'index.php';
        }, 100); 
    })
    .catch(error => {
        console.error('Error al enviar el código:', error); // Mostrar errores en la consola
    });
};





// generar codigo aleatorio para transferencias

const generarYMostrarCodigo = () => {
    const longitud = 8; // Longitud del código
    const caracteres = 'ABCDEFGHJKMNOPQRSTUVWXYZ123456789';
    let codigo = '';

    for (let i = 0; i < longitud; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        codigo += caracteres[indice];
    }

    // Obtener el ID del input oculto
    const idcode = document.getElementById('idcode').value;

    // Ocultar el botón
    document.getElementById('codigotrf').style.display = 'none';

    // Mostrar el código en la página
    document.getElementById('trfcode').innerHTML = `<span class="resaltado">Código para transferencia: <h2>${codigo}</h2></span>`;

    // Enviar el código y el ID al archivo PHP
    fetch('./php/code.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            codigo: codigo,
            idcode: idcode
        })
    })
    .then(response => response.text())
    .then(data => {
        console.log('Código enviado con éxito', data);
        // Puedes manejar la respuesta del servidor aquí
    })
    .catch(error => {
        console.error('Error al enviar el código:', error);
    });
};




            
function mostrarDialogo() {
    document.getElementById('myDialog').showModal();
}



// Cerrar el diálogo
function cerrarDialogo() {    document.getElementById('myDialog').close();
};



function mostrarfirma() {
    document.getElementById('dialogFirma').showModal();
    
    // Dar tiempo para que el dialog se renderice
    setTimeout(() => {
        inicializarCanvas();
    }, 150);
}




function cerrarfirma() {    document.getElementById('dialogFirma').close();
};


function subirArchivo(tipo) {
    // Determina los elementos y URL según el tipo
    let fileInput, idElement, formData, url, idName, cuota;
    
    if (tipo === 'comprobante' || tipo === 'saldo') {
        fileInput = document.getElementById('fileInput');
        idElement = document.getElementById('id');
        idName = 'id';
        cuota = tipo;
        url = './php/uploads.php';
    } else if (tipo === 'cm') {
        fileInput = document.getElementById('fileInputcm');
        idElement = document.getElementById('idcm');
        idName = 'idcm';
        url = './php/uploadscm.php';
    } else {
        console.error('Tipo de archivo no válido.');
        alert('Error: Tipo de archivo no válido.');
        return;
    }
    
    // Validar que existan los elementos
    if (!fileInput || !idElement) {
        console.error('Error: Elementos del formulario no encontrados.');
        alert('Error: No se encontraron los elementos necesarios en el formulario.');
        return;
    }
    
    // Validar que haya un ID
    const idValue = idElement.value.trim();
    if (!idValue || isNaN(idValue) || parseInt(idValue) <= 0) {
        alert('Error: ID no válido.');
        return;
    }
    
    // Validar que se haya seleccionado un archivo
    const file = fileInput.files[0];
    if (!file) {
        alert('Por favor, selecciona un archivo primero.');
        return;
    }
    
    // Validar extensión del archivo
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'pdf'];
    const fileExtension = file.name.split('.').pop().toLowerCase();
    
    if (!allowedExtensions.includes(fileExtension)) {
        alert('Solo se permiten archivos JPG, JPEG, PNG y PDF.');
        fileInput.value = ''; // Limpiar el input
        return;
    }
    
    // Validar tamaño del archivo (máximo 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB en bytes
    if (file.size > maxSize) {
        alert('El archivo es demasiado grande. El tamaño máximo es 5 MB.');
        fileInput.value = ''; // Limpiar el input
        return;
    }
    
    // Mostrar indicador de carga (opcional - ajustar según tu UI)
    const originalText = event.target ? event.target.textContent : '';
    if (event.target) {
        event.target.disabled = true;
        event.target.textContent = 'Subiendo...';
    }
    
    // Preparar FormData
    formData = new FormData();
    formData.append(tipo === 'cm' ? 'filecm' : 'file', file);
    formData.append(idName, idValue);
    
    if (tipo === 'comprobante' || tipo === 'saldo') {
        formData.append('cuota', cuota);
    }
    
    // Enviar archivo
    fetch(url, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        // Guardar el status antes de procesar
        const statusOk = response.ok;
        
        return response.text().then(text => {
            if (!statusOk) {
                throw new Error(text || 'Error desconocido en el servidor');
            }
            return text;
        });
    })
    .then(data => {
        console.log('Respuesta del servidor:', data);
        alert('Archivo subido con éxito');
        
        // Limpiar el input de archivo
        fileInput.value = '';
        
        // Redirigir después de un breve delay para que el usuario vea el mensaje
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    })
    .catch(error => {
        console.error('Error al subir el archivo:', error);
        alert('Error al subir el archivo: ' + error.message);
        
        // Restaurar el botón si existe
        if (event.target) {
            event.target.disabled = false;
            event.target.textContent = originalText;
        }
    });
}

// Función auxiliar para validar archivos antes de intentar subirlos
function validarArchivoPreview(inputElement, previewElement) {
    const file = inputElement.files[0];
    
    if (!file) {
        if (previewElement) previewElement.textContent = '';
        return;
    }
    
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'pdf'];
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    let mensaje = '';
    let esValido = true;
    
    if (!allowedExtensions.includes(fileExtension)) {
        mensaje = '❌ Solo se permiten archivos JPG, JPEG, PNG y PDF';
        esValido = false;
    } else if (file.size > maxSize) {
        mensaje = '❌ El archivo es demasiado grande (máx. 5 MB)';
        esValido = false;
    } else {
        const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
        mensaje = `✓ ${file.name} (${sizeMB} MB)`;
    }
    
    if (previewElement) {
        previewElement.textContent = mensaje;
        previewElement.style.color = esValido ? 'green' : 'red';
    }
    
    if (!esValido) {
        inputElement.value = '';
    }
    
    return esValido;
}


// cambiar a elite

const cambiarElite = () => {


    // Obtener el ID del input oculto
    const idcode = document.getElementById('idcode').value;

    // Ocultar el botón
    document.getElementById('cambioelite').style.display = 'none';

    // Mostrar el código en la página
    document.getElementById('estadoElite').innerHTML = `<span class="resaltado">Solicitud enviada ✅</span>`;

    // Enviar el código y el ID al archivo PHP
    fetch('./src/solicitud.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            idcode: idcode
        })
    })
    .then(response => response.text())
    .then(data => {
        console.log('Código enviado con éxito', data);
        // Puedes manejar la respuesta del servidor aquí
    })
    .catch(error => {
        console.error('Error al enviar el código:', error);
    });
};



const mostrarmail = () => alert("✉️CONTACTANOS!\ninfotrialapaz@gmail.com");



// Código para firma digital
function iniciarFirma() {
    // Referencias a elementos
    const dialog = document.querySelector("#dialogFirma");
    
    // Variables del canvas (se inicializan cuando se abre el dialog)
    let canvas, contexto;
    let btnDescargar, btnLimpiar, btnCerrar;
    
    const COLOR_PINCEL = "black";
    const COLOR_FONDO = "rgba(0, 0, 0, 0)";
    const GROSOR = 2;
    
    let xAnterior = 0, yAnterior = 0, xActual = 0, yActual = 0;
    let haComenzadoDibujo = false;
    
    // Funciones auxiliares
    const obtenerXReal = (clientX) => clientX - canvas.getBoundingClientRect().left;
    const obtenerYReal = (clientY) => clientY - canvas.getBoundingClientRect().top;
    
    const limpiarCanvas = () => {
        contexto.fillStyle = "white";
        contexto.fillRect(0, 0, canvas.width, canvas.height);
        contexto.fillStyle = COLOR_FONDO;
    };
    
    // Eventos de dibujo
    const onClicOToqueIniciado = evento => {
        xAnterior = xActual;
        yAnterior = yActual;
        xActual = obtenerXReal(evento.clientX);
        yActual = obtenerYReal(evento.clientY);
        
        contexto.beginPath();
        contexto.fillStyle = COLOR_PINCEL;
        contexto.fillRect(xActual, yActual, GROSOR, GROSOR);
        contexto.closePath();
        
        haComenzadoDibujo = true;
    };
    
    const onMouseODedoMovido = evento => {
        evento.preventDefault();
        if (!haComenzadoDibujo) return;
        
        let target = evento;
        if (evento.type.includes("touch")) {
            target = evento.touches[0];
        }
        
        xAnterior = xActual;
        yAnterior = yActual;
        xActual = obtenerXReal(target.clientX);
        yActual = obtenerYReal(target.clientY);
        
        contexto.beginPath();
        contexto.moveTo(xAnterior, yAnterior);
        contexto.lineTo(xActual, yActual);
        contexto.strokeStyle = COLOR_PINCEL;
        contexto.lineWidth = GROSOR;
        contexto.stroke();
        contexto.closePath();
    };
    
    const onMouseODedoLevantado = () => {
        haComenzadoDibujo = false;
    };
    
    // Función para limpiar eventos previos
    const limpiarEventos = () => {
        if (!canvas) return;
        
        ["mousedown", "touchstart"].forEach(nombreDeEvento => {
            canvas.removeEventListener(nombreDeEvento, onClicOToqueIniciado);
        });
        
        ["mousemove", "touchmove"].forEach(nombreDeEvento => {
            canvas.removeEventListener(nombreDeEvento, onMouseODedoMovido);
        });
        
        ["mouseup", "touchend"].forEach(nombreDeEvento => {
            canvas.removeEventListener(nombreDeEvento, onMouseODedoLevantado);
        });
    };
    
    // Función para inicializar el canvas (ahora es global dentro de iniciarFirma)
    window.inicializarCanvas = () => {
        // Obtener referencias a elementos dentro del dialog
        canvas = document.querySelector("#canvas");
        btnDescargar = document.querySelector("#btnDescargar");
        btnLimpiar = document.querySelector("#btnLimpiar");
        btnCerrar = document.querySelector("#btnCerrar");
        
        if (!canvas) {
            console.error("No se encontró el elemento canvas");
            return;
        }
        
        // IMPORTANTE: Establecer dimensiones del canvas
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width || 500;  // Valor por defecto si no tiene dimensiones
        canvas.height = rect.height || 300;
        
        // Configurar canvas
        contexto = canvas.getContext("2d");
        limpiarCanvas();
        
        // Limpiar eventos previos por si acaso
        limpiarEventos();
        
        // Agregar eventos de dibujo
        ["mousedown", "touchstart"].forEach(nombreDeEvento => {
            canvas.addEventListener(nombreDeEvento, onClicOToqueIniciado);
        });
        
        ["mousemove", "touchmove"].forEach(nombreDeEvento => {
            canvas.addEventListener(nombreDeEvento, onMouseODedoMovido);
        });
        
        ["mouseup", "touchend"].forEach(nombreDeEvento => {
            canvas.addEventListener(nombreDeEvento, onMouseODedoLevantado);
        });
        
        // Configurar botones
        if (btnLimpiar) {
            btnLimpiar.onclick = limpiarCanvas;
        }
        
        if (btnCerrar) {
            btnCerrar.onclick = () => {
                document.getElementById('dialogFirma').close();
            };
        }
        
        if (btnDescargar) {
            btnDescargar.onclick = async () => {
                // Validar que no esté vacío
                const imageData = contexto.getImageData(0, 0, canvas.width, canvas.height);
                const isEmpty = !imageData.data.some(channel => channel !== 0);
                
                if (isEmpty) {
                    alert("Por favor, dibuja tu firma antes de guardar");
                    return;
                }
                
                btnDescargar.disabled = true;
                btnDescargar.value = "Guardando...";
                
                const data = canvas.toDataURL("image/png");
                const fd = new FormData();
                fd.append("id", datos[0].id);
                fd.append("imagen", data);
                
                try {
                    const respuestaHttp = await fetch("./php/guardafirma.php", {
                        method: "POST",
                        body: fd,
                    });
                    
                    if (!respuestaHttp.ok) {
                        throw new Error(`Error: ${respuestaHttp.status}`);
                    }
                    
                    const respuestaTexto = await respuestaHttp.text();
                    console.log("Respuesta del servidor:", respuestaTexto);
                    alert("Firma guardada correctamente. No es necesario que imprimas el deslinde");
                     window.location.href = "index.html";
                  
                } catch (error) {
                    console.error("Error al enviar la firma:", error);
                    alert("Error al guardar la firma. Por favor, intenta nuevamente.");
                } finally {
                    btnDescargar.disabled = false;
                    btnDescargar.value = "Guardar firma";
                }
            };
        }
        
       // console.log("Canvas inicializado correctamente", canvas.width, canvas.height);
    };
    
    // Limpiar al cerrar
    if (dialog) {
        dialog.addEventListener('close', () => {
            limpiarEventos();
            haComenzadoDibujo = false;
        });
    } else {
        console.error("No se encontró el elemento dialog con id 'dialogFirma'");
    }
}

// Llamar una sola vez cuando carga la página
iniciarFirma();

// Función para mostrar el dialog
function mostrarfirma() {
    document.getElementById('dialogFirma').showModal();
    
    // Dar tiempo para que el dialog se renderice completamente
    setTimeout(() => {
        inicializarCanvas();
    }, 150);
}

// Fin -- código para firma digital