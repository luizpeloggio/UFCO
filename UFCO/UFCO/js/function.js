$(document).ready(function(){

    function aumentarLetra() {
        $(".footerMain  .footerInfo .footerInfo-wrapper ul li ").on("mouseover",function(){
            $(this).addClass("aumentarLetra");
        });
        $(".footerMain  .footerInfo .footerInfo-wrapper ul li ").on("mouseleave",function(){
            $(this).removeClass("aumentarLetra");
        });
    }aumentarLetra();


    function clickPassarFoto(){

    let contador = 0;
    let $fotos = $(".photos .photo-wrapper");
    let total = $fotos.length;

    $fotos.hide().eq(0).show();

    $("#seta-proxima").on("click", function(){
        contador++;
        if(contador == total){
            contador = 0;
        }
        $fotos.hide().eq(contador).show();

    });

    $("#seta-anterior").on("click", function(){
        contador--;
        if(contador <0){
            contador = total -1;
        }
        $fotos.hide().eq(contador).show();

    });

    }clickPassarFoto();


});

    function mudarCor(){
        let $div1 = $(".section-2 .div-1");

        $div1.on("mouseover", function(){
            $(this).addClass("telaRoxa");
        });
        $div1.on("mouseleave", function(){
            $(this).removeClass("telaRoxa");
        });
    }mudarCor();