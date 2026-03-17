<script setup>
import { ref } from 'vue'
import { useRouter } from "vue-router";
import {useAuth} from '../services/auth'

const router = useRouter();
const { register, loading, error } = useAuth()

  const rules = {
    required: value => !!value || 'Required.',
    min: v => v.length >= 8 || 'Min 8 characters',
    passwordMatch: () => password === confirmPassword ||`Password must match`,
  }

  const show1 = ref(false)
  const show2 = ref(true)
  const password = ref(null)
  const confirmPassword = ref(null)
  const show1confirm = ref(false)
  //models
  const firstname =ref(null)
  const lastname =ref(null)
  const email = ref(null)
  const phoneNumber =ref(null)
  const gender =ref(null)
  const dob =ref(null)
  const gymLocation = ref (null)

  const signUp = async () => {

    loading.value = true;
    error.value = "";

    const formData = new FormData();
    formData.append("name", firstname.value +' '+ lastname.value,);
    formData.append("email", email.value);
    formData.append("phoneNumber", phoneNumber.value);
    formData.append("dob", dob.value);
    formData.append("gender", gender.value);
    formData.append("gymLocation", gymLocation.value);
    formData.append("password", password.value);
    formData.append("role_id", 4);

    try {
        await register(formData)
    
        // Redirect after successful signup
        router.push('/homepage').then(() => {
            router.go(0); // Reloads the current route
        });
    } catch (err) {
        // Error is already handled by the auth service
        console.error('Sign up failed', err)
    }
};

</script>


    <template>
        <v-container width="50%" class="text-center mt-12">
            <v-row>
                <v-col md="12">
                    <v-form>
                        <v-col md="12">
                            <!-- <v-icon color="#FFEE00" icon="mdi-dumbbell" size="x-large" class="mt-8 mb-5"></v-icon> -->
                             <img src="\OSb5IkJHQVpsdpgcBb01WUBpHg.jpg" alt="wklfslk" style="width: 50%;height: 50%;">
                        </v-col>
                        <v-row>
                            <v-col>
                                <div class="text- display-small font-weight-medium">Sign up to Macfit gym</div>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Firstname</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined" v-model="firstname"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">last name</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined" v-model="lastname"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">email</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined" v-model="email"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Phone number</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined" type="number" v-model="phoneNumber"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Gender</div>
                            </v-col>
                            <v-col md="6">
                                <v-radio-group inline v-model="gender">
                                    <v-radio label="Male" value="Male"></v-radio>
                                    <v-radio label="female" value="female"></v-radio>
                                    <v-radio label="Creture" value="Creture"></v-radio>
                                </v-radio-group>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Date of Birth</div>
                            </v-col>
                            <v-col md="6">
                                <v-date-input label="Date input" v-model="dob"></v-date-input>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Gym Location</div>
                            </v-col>
                            <v-col md="6">
                                <v-select
                                    label="Select"
                                    :items="['Kibra', 'Ogomo Valley', 'Juja', 'Kajiado']"
                                    variant = "outlined"
                                    v-model="gymLocation"
                                ></v-select>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Password</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field
                                    v-model="password"
                                    :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                                    :rules="[rules.required, rules.min]"
                                    :type="show1 ? 'text' : 'password'"
                                    hint="At least 8 characters"
                                    variant="outlined"
                                    name="input-10-1"
                                    @click:append="show1 = !show1"
                                ></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Confirm Password</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field
                                    v-model="confirmPassword"
                                    :append-icon="show1confirm ? 'mdi-eye' : 'mdi-eye-off'"
                                    :rules="[rules.required, rules.min,rules.passwordMatch]"
                                    :type="show1confirm ? 'text' : 'password'"
                                    hint="At least 8 characters"
                                    variant="outlined"
                                    name="input-10-1"
                                    @click:append="show1confirm = !show1confirm "
                                ></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-btn style="background-color:#5AFF1E" variant="elevated" width="200px" @click="signUp">Sign Up</v-btn>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col mb="12">
                                <div>Already have an account? 
                                    <router-link to="/login"> login</router-link></div>
                            </v-col>
                        </v-row>

                    </v-form>
                </v-col>
            </v-row>
        </v-container>

    </template>