<?php
    $id = $session_user_id;
    $data = dbQuery("SELECT id,first_name,last_name,username,contact_number,email,profileImage FROM $users_table WHERE id = '$session_user_id'");    
    $data['data'] = $data['data'][0];

    if($data['data']['profileImage']){
        $data['data']['db_image'] = $domainPath."/uploads/user_profiles/".$data['data']['profileImage'];
    }//End if condition

    echo json_encode($data);
?>