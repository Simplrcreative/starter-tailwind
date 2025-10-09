export default function forms() {

    //FLOATING LABELS
    $(document).on('focus', '.form-control',
        function() {
            $(this).closest('.form-floating').find('label').addClass('active');
            $(this).addClass('active');
        }
    );
    $(document).on('click', '.form-floating label',
        function() {
            $(this).closest('.form-floating').find('label').addClass('active');
            $(this).closest('.form-floating').find('input').trigger('focus');
            $(this).closest('.form-floating').find('select').trigger('focus');
            $(this).closest('.form-floating').find('textarea').trigger('focus');
   
            $(this).addClass('active');
        }
    );
    $(document).on('blur', 'input.form-control,textarea.form-control,select.form-control',
    function() {
        if ($(this).closest('.form-floating').find('input').val() == '' || $(this).closest('.form-floating').find('textarea').val() == '' || $(this).closest('.form-floating').find('select').val() == '') {
            $(this).closest('.form-floating').find('label').removeClass('active');
            $(this).removeClass('active');
        }
    }
    );

    $('input.form-control,textarea.form-control,select.form-control').each(function() {
        if ($(this).val().length > 0) {
            $(this).closest('.form-floating').find('label').addClass('active');
            $(this).addClass('active');
        }
    });

    //CONTACT FORM 7
    var loader = $('.barba-container').find('.ajax-loader');
    if (!loader.length) {      
        $( 'div.wpcf7 > form' ).each( function() {
            var $form = $( this );
            wpcf7.init($form[0]);
        } );
    } 

}