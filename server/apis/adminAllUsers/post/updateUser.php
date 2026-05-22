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
// print_r($res);
if ($res['status']) {
    unset($_POST['country_ref_id']);
    unset($_POST['payment_method_ref_id']);
    unset($_POST['paypal_email']);
    $userData = get_user_data_by_general_user_id('id',$_POST['id']);
    $_POST['id'] = $userData['id'];
    $_POST['username'] = $username;
    // print_r($_POST);
    #Update user table
    $res = dbQuery('post', $_POST, $users_table);
    // print_t($res);
    if ($res['status']) {
        if ($profileImage) {
            $fileName = $res['id']."_".randCode(5).'_profileImage.png';
            $folderPath = '../uploads/user_profiles/';
            if (base64_to_image($profileImage, $folderPath, $fileName)) {
                dbQuery('post', array('id' => $res['id'], 'profileImage' => $fileName), $users_table);
                @unlink($folderPath.$userData['profileImage']);
            } //End if condition
        } //End if condition
    } //End if condition
} //End if condition
$res['successNotify'] = true;
$res['successMsg'] = "User has been updated successfully";
echo json_encode($res);
