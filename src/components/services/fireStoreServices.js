import FireStore from '../fireStoreNotification';
import { GetUserData, GetCurrentDate, GetCurrentTime } from './index';


export const AddTicketNotifyToAdmin = (obj) => {
  let collectionName = 'ticket';
  let docName = 'admin';
  FireStore.collection(collectionName).doc(docName).get().then(function (res) {
    res = res.exists ? res.data() : {};

    let keys = Object.keys(res);
    if (keys.length > 0) {
      keys = parseInt(keys[keys.length - 1]) + 1;
    } else {
      keys = '0';
    }//End if condition

    res[keys] = {
      ...obj,
      user_id: GetUserData().id,
      user_name: GetUserData().first_name + ' ' + GetUserData().last_name,
      inserted_date: GetCurrentDate(),
      inserted_time: GetCurrentTime(),
      seen: false,
    };
    FireStore.collection(collectionName).doc(docName).set(res);
  }).catch(function (error) { console.log("Error getting document:", error); });
}//End addTicketNotify

export const AddTicketNotifyToClient = (obj, user_ref_id) => {
  let collectionName = 'ticket';
  let docName = user_ref_id;
  FireStore.collection(collectionName).doc(docName).get().then(function (res) {
    res = res.exists ? res.data() : {};

    let keys = Object.keys(res);
    if (keys.length > 0) {
      keys = parseInt(keys[keys.length - 1]) + 1;
    } else {
      keys = '0';
    }//End if condition

    res[keys] = {
      ...obj,
      user_id: GetUserData().id,
      user_name: GetUserData().first_name + ' ' + GetUserData().last_name,
      inserted_date: GetCurrentDate(),
      inserted_time: GetCurrentTime(),
      seen: false,
    };
    FireStore.collection(collectionName).doc(docName).set(res);
  }).catch(function (error) { console.log("Error getting document:", error); });
}//End addTicketNotify

export const TicketConNotify = (obj, user_ref_id = false) => {
  if (GetUserData().general_user_ref_id) {
    AddTicketNotifyToAdmin(obj);
  } else {
    AddTicketNotifyToClient(obj, user_ref_id);
  }//End if condition
}//End function


export const AddGiftSentNotifyToGiftPerson = (obj, receiver_ref_id) => {
  let collectionName = 'gift';
  let docName = receiver_ref_id;
  FireStore.collection(collectionName).doc(docName).get().then(function (res) {
    res = res.exists ? res.data() : {};

    let keys = Object.keys(res);
    if (keys.length > 0) {
      keys = parseInt(keys[keys.length - 1]) + 1;
    } else {
      keys = '0';
    }//End if condition

    res[keys] = {
      ...obj,
      sender_id: GetUserData().id,
      sender_name: GetUserData().first_name + ' ' + GetUserData().last_name,
      inserted_date: GetCurrentDate(),
      inserted_time: GetCurrentTime(),
      seen: false,
    };
    FireStore.collection(collectionName).doc(docName).set(res);
  }).catch(function (error) { console.log("Error getting document:", error); });
}//End addTicketNotify


// export const AddTicketNotifyToAdmin = (obj) => {
//   let userId = admin ? undefined : (GetUserData() && GetUserData().id);
//   let setObj = { ...oldObj };
//   setObj[RandomAlphaNumber()] = obj;
//   // console.log(setObj);return false;
//   if (userId) {
//     FireStore.collection(collectionName).doc(userId).set(setObj, (error) => { console.log('Error!', error); });
//   } else {
//     // Add a new document with a generated id.
//     FireStore.collection(collectionName).add(setObj);
//   }

// }//End addTicketNotify
