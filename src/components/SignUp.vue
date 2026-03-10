<script setup>
import { ref } from 'vue'

  const rules = {
    required: value => !!value || 'Required.',
    min: v => v.length >= 8 || 'Min 8 characters',
    emailMatch: () => (`The email and password you entered don't match`),
  }

  const show1 = ref(false)
  const show2 = ref(true)
  const password = ref(null)
  const confirmPassword = ref(null)
  const show1confirm = ref(false)

</script>


    <template>
        <v-container width="50%" class="text-center mt-12">
            <v-row>
                <v-col md="12">
                    <v-form>
                        <v-col md="12">
                            <v-icon color="#FFEE00" icon="mdi-dumbbell" size="x-large" class="mt-8 mb-5"></v-icon>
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
                                <v-text-field variant="outlined"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">last name</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">email</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Phone number</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined" type="number"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Gender</div>
                            </v-col>
                            <v-col md="6">
                                <v-radio-group inline>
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
                                <v-date-input label="Date input"></v-date-input>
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
                                    v-model="password"
                                    :append-icon="show1confirm ? 'mdi-eye' : 'mdi-eye-off'"
                                    :rules="[rules.required, rules.min]"
                                    :type="show1confirm ? 'text' : 'password'"
                                    hint="At least 8 characters"
                                    variant="outlined"
                                    name="input-10-1"
                                    @click:append="show1confirm = !show1"
                                ></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-btn style="background-color:#5AFF1E" variant="elevated" width="200px">Login</v-btn>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col mb="12">
                                <div>New to MacFit gym? Create a new Account</div>
                            </v-col>
                        </v-row>

                    </v-form>
                </v-col>
            </v-row>
        </v-container>

    </template>