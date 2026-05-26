let generate = document.getElementById('generate');
generate.addEventListener('click' , ()=>{
    let text = document.getElementById('text').value;
    if(!text){
        swal({
            title: 'Error' ,
            text: 'Please enter Text or URL' ,
            icon: 'error'
        })
        return;
    }

    let qr = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(text);
    document.getElementById('qrbox').innerHTML = '<img src="'+qr+'">';
})