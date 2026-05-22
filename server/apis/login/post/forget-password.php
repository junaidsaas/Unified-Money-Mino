<?php

if (!isset($_POST)) {die();}

require_once '../plugins/PHPMailer_v5.1/class.phpmailer.php'; //library added in download source
// print_r($_POST);die();
$forgetPassLink = $redirectPath . '/resetPassword/' . $_POST['forgetPassData'];
$username = $_POST['username'];
$res = dbQuery("SELECT first_name,last_name,password,email FROM $users_table WHERE username = '$username'");
// print_r($res);exit();

if (sizeof($res['data']) >= 1) {
    $res = $res['data'][0];

    $emailMsg = '
      <table style="border-collapse:collapse;table-layout:fixed;min-width:320px;width:100%;background-color:#f2f4f6" cellpadding="0" cellspacing="0" role="presentation"><tbody><tr><td>

      <!--div style="margin:0 auto;max-width:560px;min-width:280px;width:280px;width:calc(28000% - 167440px);font-family:sans-serif">
        <p style="margin:0px;padding:10px 0px;font-size:12px;color:#717a8a;">Forget Password</p>
      </div--><!--End Container -->

      <div role="section" style="background-color:#ffffff">
        <div style="margin:0 auto;max-width:600px;min-width:320px;width:320px;width:calc(28000% - 167400px);word-wrap:break-word;word-break:break-word;font-family:sans-serif">
          <div style="margin:0px 20px;">
            <br/><br/>
            <a style="text-decoration:underline;color:#7856ff" href="' . @$companyWebSite . '">
              <img style="border:0;display:block;height:auto;width:100%;max-width:170px" alt="' . $productName . ' logo" width="200" src="' . $emailImagePath . '/img/product-logopsd-h.png">
            </a>
            <br/><br/>
            <p style="margin:0px">Dear subscribers,</p>
            <br/>
            <!--h1 style="margin:0px;font-weight:normal;color:#111324;font-size:22px;line-height:31px;">Forgot your password?</h1-->
            <p style="margin:0px">To reset the password to your '.$companyDetails['name'].' account, click the below Button:</p>
            <br/>
            <a
            style="border-radius:4px;display:inline-block;font-size:14px;font-weight:bold;line-height:24px;padding:12px 24px;text-align:center;text-decoration:none!important;color:#ffffff!important;background-color:#f25e63;font-family:sans-serif"
            href="' . $forgetPassLink . '" target="_blank" >Reset Password</a>
            <br/>
            <p>If above Button is not clickable, please copy the whole link and paste it in your browser.</p>
            <a href="' . $forgetPassLink . '" target="_blank" >'.$forgetPassLink.'</a>
            <br/>
            <p>Should you have any questions or concerns, please contact us at <a href="mailto:'.$companyDetails['emailSupport'].'">'.$companyDetails['emailSupport'].'</p>
            Sincerely,<br/>
            '.$companyDetails['name'].'
            </div><!--End margins-->
        </div><!--End Container -->
        <br/><br/>
      </div>

      '.$emailFooter.'
    </td></tr></tbody></table>
    ';

    $receiverArr = array(array('email' => $res['email'], 'name' => $res['first_name'] . " " . $res['last_name']));
    $content = array(
        'subject' => 'Reset Password',
        'body' => $emailMsg,
        'plaintext' => 'This is the plain text version of the email content',
    );

    $res = emailPHPMailer($companyDetails['emailSender']['noreply'], $receiverArr, $content);

    if ($res['status']) {
        $res['successTitle'] = 'Email sent!';
        $res['successMsg'] = 'Password reset confirmation email was sent to your email.';
        // $res['msg'] = array(
        //     'msg1' => 'We\'ve sent an email to your linked email with this username, Click the link in the email to reset your password.',
        //     'msg2' => 'If you don\'t  see the email, check other places it might be, like your junk, spam, social or other folders.');
        $res['msg'] = array(
            'msg1' => 'Password reset confirmation email was sent to your email.',
            // 'msg2' => 'If you don\'t  see the email, check other places it might be, like your junk, spam, social or other folders.'
          );
        $res['successNotify'] = true;
        $res['successNotifyType'] = 'notify';
    } //End if condition

} else {
    $res['status'] = false;
    $res['errorTitle'] = 'Username is not registered';
    $res['errorMsg'] = 'Please provide your registered username';
} //End if condition

echo json_encode($res);
