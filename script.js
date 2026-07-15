console.log('Proyecto Patrimonio Boyacense');function mostrarInfo(lugar){

const info=document.getElementById("infoMapa");

if(lugar==="bogota"){

info.innerHTML=`
<h3>🏫 Bogotá</h3>

<p>
La salida comenzó a las 4:30 a.m. desde el colegio con destino al departamento de Boyacá.
</p>
`;

}

if(lugar==="mongui"){

info.innerHTML=`
<h3>🏘️ Monguí</h3>

<p>
Visitamos la plaza principal, la basílica, el puente colonial y una fábrica artesanal donde aprendimos a fabricar balones.
</p>
`;

}

if(lugar==="sogamoso"){

info.innerHTML=`
<h3>🏺 Sogamoso</h3>

<p>
Conocimos el Templo del Sol y el Museo Arqueológico, aprendiendo sobre la historia y el legado de la cultura muisca.
</p>
`;

}

if(lugar==="regreso"){

info.innerHTML=`
<h3>🚌 Regreso</h3>

<p>
Después de un día lleno de aprendizaje regresamos a Bogotá aproximadamente a las 8:00 p.m.
</p>
`;

}

}
function abrirImagen(imagen){
    document.getElementById("visor").style.display="flex";
    document.getElementById("imagenGrande").src=imagen.src;
}

function cerrarVisor(){
    document.getElementById("visor").style.display="none";
}