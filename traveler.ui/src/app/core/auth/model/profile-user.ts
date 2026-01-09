import {RegisterRequest} from "../../../pages/register/register-request";

export class ProfileUser extends RegisterRequest {
  profilePic: string | null;

  constructor(name: string, username: string, email: string, password: string, profilePic: string | null) {
    super(name, username, email, password);
    this.profilePic = profilePic;
  }
}
