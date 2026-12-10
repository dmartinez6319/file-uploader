import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local"; // alias as to refer to Strategy as localstrategy
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs"

// done tells passport the result of the strategy auth attempt (null,user) = sucess, (e) = error

// username-password strategy
passport.use(
    new LocalStrategy(async (username,password, done) => {
        try {

            // Look for matching username in database
            const user = await prisma.user.findUnique({
                where: {name: username}
            })

            // Check for null passwords since you cant compare bycrpt to null
            if (!user || !user.password){
                return done(null,false,{message: "Incorrect Username or passowrd"})
            }

            // Look for matching password to assiocated username
            const match = await bcrypt.compare(password,user.password)

            if (!match){
                return done(null,false,{message: "Incorrect Password"})
            }

            return done(null,user)

        } catch (e) {
            return done(e)
        }
    })
)

// google oauth strategy
passport.use(
    new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL,
        state: true
    },
    async (accessToken,refreshToken,profile,done) => {
        try {
            
            let user = await prisma.user.findUnique({
                where: {
                    google_id: profile.id
                }
            })

            if (user){
                return done(null,user)
            }

            const email = profile.emails?.[0]

            if (!email?.value || email.verified !== true) {
                return done(null,false, {
                    message: "Verfied Email Required"
                })
            }

            const existingUser = await prisma.user.findUnique({
                where: {
                    email: email.value
                }
            })

            if (existingUser) {
                return done(null, false, {
                    message: "Account already exists. Log in normally."
                })
            }

            user = await prisma.user.create({
                data: {
                    google_id: profile.id,
                    name: `${profile.name.givenName}_${profile.id}`,
                    email: email.value,
                }
            })

            return done(null,user)
        } catch (e) {
            return done(e)
        }
    }
)
)

// Ran after a user authenticates

passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Ran every time a user requests a route with a login session

passport.deserializeUser(async (id, done) => {
  try {

    const user = await prisma.user.findUnique({
        where: {id: id},
        select: {
            id: true,
            name: true,
            role: true
        }
    })

    done(null, user);
  } catch(err) {
    done(err);
  }
});

export default passport