<?php

$sl = $live_server;
$localEmail = 'kashiffazal99@gmail.com';
$localCCEmail = 'kashiffazalfullstack@gmail.com';

//Company Details
$companyDetails = array();
$companyDetails['name'] = 'Unified Money Minds';
$companyDetails['name-pyt'] = $companyDetails['name'].' Pty Ltd';
$companyDetails['address'] = '301 Sabal Palmetto Ct, Moncks Corner, SC 29461, USA';

#Emails
$companyDetails['emailDomain'] = 'unifiedmoneyminds.com';
$companyDetails['emailSupport'] = 'support@'.$companyDetails['emailDomain'];
$companyDetails['emailNoreply'] = 'noreply@'.$companyDetails['emailDomain'];
$companyDetails['emailNotify'] = 'notifications@'.$companyDetails['emailDomain'];

// $companyDetails['emailDomain'] = 'gmail.com';
// $companyDetails['emailSupport'] = $sl ? 'yushintechnologies@'.$companyDetails['emailDomain'] : $localEmail;
// $companyDetails['emailNoreply'] = $sl ? 'yushintechnologies@'.$companyDetails['emailDomain'] : $localEmail;
// $companyDetails['emailNotify'] = $sl ? 'yushintechnologies@'.$companyDetails['emailDomain'] : $localEmail;

$productName = $companyDetails['name'];

$emailHeader = '
<br/>
<a style="text-decoration:underline;color:#7856ff" href="'.@$companyWebSite.'">
  <img style="border:0;display:block;height:auto;width:100%;max-width:170px" alt="'.$productName.' logo" width="200" src="'.$emailImagePath.'/img/product-logopsd-h.png">
</a>
<br/><br/>
';
$emailFooter = '
<div style="margin:0 auto;max-width:560px;min-width:280px;width:280px;width:calc(28000% - 167440px);font-family:sans-serif">
<p style="margin:0px;padding:10px 0px;font-size:12px;color:#717a8a;line-height: 19px;">This Email has been sent from '.$companyDetails['name'].'.<br>'.$companyDetails['address'].'</p>
</div>';


$companyDetails['emailSender'] = array(
    'support' => array('name' => $companyDetails['name'], 'email' => $companyDetails['emailSupport']),
    'noreply' => array('name' => $companyDetails['name'], 'email' => $companyDetails['emailNoreply']),
    'notify' => array('name' => $companyDetails['name'], 'email' => $companyDetails['emailNotify']),
);

// $companyDetails['emailAdminReceiver'] = array('name' => 'Support Team', 'email' => $sl ? 'support@'.$companyDetails['emailDomain'] : $localEmail);
// $companyDetails['emailSender'] = array('name' => $companyDetails['name'], 'email' => 'contact@'.$companyDetails['emailDomain']);
// $companyDetails['mobile'] = '041-366-7496';
// $companyDetails['website'] = 'https://authenticlifecare.com.au/';

// $companyDetails['defaultCCEmail'] = $sl ? 'm.ainan@'.$companyDetails['emailDomain'] : $localCCEmail;
// $companyDetails['defaultCCName'] = 'Mohamed Ainan';
// $companyDetails['defaultBCCEmail'] = $localEmail;
// $companyDetails['defaultBCCName'] = 'Kashif Fazal';



#Email sender
// $emailSenderArrCompany = $companyDetails['emailSender'];
// $emailSenderArrProduct = $companyDetails['emailSender'];
$SMTPCred = array(
    // 'host' => 'innotechcloud.com',
    // 'username' => 'inquiry@innotechcloud.com',
    // 'password' => 'Xqzh8)G_vq,A',
    // 'port' => '465',
    // 'SMTPSecure' => 'ssl'

    // 'host' => 'smtp.gmail.com',
    // 'username' => 'yushintechnologies@gmail.com',
    // 'password' => '123!@#)(_ffkma#kma123P()_',
    // 'port' => 587,
    // 'SMTPSecure' => 'tls'

     'host' => 'email-smtp.us-east-2.amazonaws.com',
     'username' => 'AKIA46T2QV7QMN7N2SWB',
     'password' => 'BCnnnmqVqU76Tuh5REagx1mZE5HLazyScbcK9nsCPVyR',
     'port' => 587,
     'SMTPSecure' => 'tls'

  //  'host' => 'unifiedmoneyminds.com',
  //  'username' => 'noreply@unifiedmoneyminds.com',
//    'password' => 'X#(t2hz61I3NrS',
  //  'port' => 465,
//    'SMTPSecure' => 'ssl'


    // 'host' => 'smtp.gmail.com',
    // 'username' => 'support@authenticlifecare.com.au',
    // 'password' => 'mhaytuqpuvweqkad',
    // 'port' => 587,
    // 'SMTPSecure' => 'tls'

);





//authentic3076