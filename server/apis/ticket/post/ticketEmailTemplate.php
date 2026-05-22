<?php 

  $emailMsg = '

  <table style="border-collapse:collapse;table-layout:fixed;min-width:320px;width:100%;background-color:#f2f4f6" cellpadding="0" cellspacing="0" role="presentation"><tbody><tr><td>

  <div role="section" style="background-color:#ffffff">
    <div style="margin:0 auto;max-width:600px;min-width:320px;width:320px;width:calc(28000% - 167400px);word-wrap:break-word;word-break:break-word;font-family:sans-serif">
      <div style="margin:0px 20px;">
        '.$emailHeader.'
        <p style="margin:0px">Hi '.$receiverArr[0]['name'].',</p>
        <br/>
        <p style="margin:0px">Thank you for contacting our support team. A support ticket has now been opened for your request. You will be notified when a response is made by email.</p>
        <br/>
        <p style="margin:0px">You can view the ticket at any time at <br/><a href="'.$redirectPath.'/e/ticketLog">'.$redirectPath.'/e/ticketLog</p>
        <br/>
        Regards,
        <br/>
        '.$productName.'
      </div><!--End margins-->
    </div><!--End Container -->
    <br/><br/>
  </div>
  '.$emailFooter.'
  <!--End Container -->

</td></tr></tbody></table>
';
require_once('../plugins/PHPMailer_v5.1/class.phpmailer.php'); //library added in download source
$content = array(
  'subject' => '[Ticket ID: ' . $_POST['ref_number'] . '] ' . $_POST['subject'],
  'body' => $emailMsg,
  'plaintext' => 'This is the plain text version of the email content',
);
$res['emailStatus'] = emailPHPMailer($companyDetails['emailSender']['support'], $receiverArr, $content);


  //echo $emailMsg;
?>
