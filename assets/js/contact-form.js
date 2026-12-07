/**
 * contact-form.js
 * Handles the contact form on contact.html:
 *  - keeps the Submit button disabled until every field is filled in
 *    (blank/space-only answers don't count) and the email looks valid
 *  - sends the message to FormSubmit in the background, which emails it on,
 *    then swaps the form for a "Thank you!" message
 */
$(document).ready(function() {

    var $form = $('#contactForm');
    if (!$form.length) {
        return;
    }

    var $fields = $form.find('input[required], textarea[required]');
    var $submit = $('#contactSubmit');
    var $status = $('#contactStatus');

    function isComplete() {
        var complete = true;
        $fields.each(function() {
            if ($.trim(this.value) === '' || !this.checkValidity()) {
                complete = false;
            }
        });
        return complete;
    }

    function updateSubmitState() {
        $submit.prop('disabled', !isComplete());
    }

    $fields.on('input change', updateSubmitState);
    updateSubmitState();

    $form.on('submit', function(event) {
        event.preventDefault();

        // Double-check in case the button was enabled some other way
        if (!isComplete()) {
            $fields.each(function() {
                $(this).closest('.form-group').toggleClass('has-error', $.trim(this.value) === '' || !this.checkValidity());
            });
            $status.text('Please fill out every field before submitting.');
            return;
        }

        $submit.prop('disabled', true).text('Sending...');
        $status.text('');

        $.ajax({
            url: $form.attr('action'),
            method: 'POST',
            data: $form.serialize(),
            dataType: 'json',
            headers: { 'Accept': 'application/json' }
        }).done(function() {
            $form.prop('hidden', true);
            $('#contactThanks').prop('hidden', false);
        }).fail(function() {
            $status.text('Sorry, something went wrong sending your message. Please try again, or email me directly.');
            $submit.text('Submit');
            updateSubmitState();
        });
    });
});
