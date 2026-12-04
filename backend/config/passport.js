import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local"; // alias as to refer to Strategy as localstrategy
import { prisma } from "../lib/prisma.js";
import bcrypt from "bcryptjs"

// done tells passport the result of the strategy auth attempt (null,user) = sucess, (e) = error

passport.use(
    new LocalStrategy(async (username,password, done) => {
        try {

            // Look for matching username in database
            const user = await prisma.user.findUnique({
                where: {name: username}
            })

            if (!user){
                return done(null,false,{message: "Incorrect Username"})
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