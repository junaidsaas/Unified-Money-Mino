<?php
if (!isset($_POST)) {die();}
// print_r($_POST);die();

$profileImage = $_POST['profileImage'];
unset($_POST['profileImage']);
$fileName = '';

$res = dbQuery('post', $_POST, $users_table);
if ($res['status']) {
    if ($profileImage) {
        #Getting old image from db to delete it
        $oldProfileImageName = dbQuery("SELECT profileImage FROM $users_table WHERE id = '" . $_POST['id'] . "'");
        $oldProfileImageName = $oldProfileImageName['data'][0]['profileImage'];

        $fileName = $res['id'].'_profileImage.png';
        $folderPath = '../uploads/user_profiles/';
        if (base64_to_image($profileImage, $folderPath, $fileName)) {
            dbQuery('post', array('id' => $_POST['id'], 'profileImage' => $fileName), $users_table);
            $resData['profileImage'] = $fileName;
            //@unlink($folderPath . $oldProfileImageName);
        } //End if condition
    } //End if condition
} //End if condition
// } //End if condition
$res['data']['profileImage'] = $fileName;
$res['successNotify'] = true;
$res['successMsg'] = "Profile has been updated successfully";
echo json_encode($res);
