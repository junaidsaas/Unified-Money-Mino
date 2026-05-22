<?php
if (!isset($_POST)) {die();}
$username = $_POST['username'];
$profileImage = @$_POST['profileImage'];
unset($_POST['sponsor_name']);
unset($_POST['username']);
unset($_POST['profileImage']);
// print_r($_POST);die();

#Update general user profile data
$res = dbQuery('post', $_POST, $general_users_table);
$resData = array('first_name' => $_POST['first_name'], 'last_name' => $_POST['last_name']);

if ($res['status']) {
    unset($_POST['country_ref_id']);
    unset($_POST['payment_method_ref_id']);
    unset($_POST['paypal_email']);
    unset($_POST['zelle_email_phone']);
    unset($_POST['cash_app_code']);
    $userData = get_user_data_by_general_user_id();
    $_POST['id'] = $userData['id'];
    $_POST['username'] = $username;
    #Update user table
    $res = dbQuery('post', $_POST, $users_table);
    if ($res['status']) {
        if ($profileImage) {
            $fileName = $res['id'].'_profileImage.png';
            $folderPath = '../uploads/user_profiles/';
            if (base64_to_image($profileImage, $folderPath, $fileName)) {
                dbQuery('post', array('id' => $res['id'], 'profileImage' => $fileName), $users_table);
                $resData['profileImage'] = $fileName;
                // @unlink($folderPath.$userData['profileImage']);
            } //End if condition
        } //End if condition
    } //End if condition
} //End if condition
$res['data'] = $resData;
$res['successNotify'] = true;
$res['successMsg'] = "Profile has been updated successfully";
echo json_encode($res);
