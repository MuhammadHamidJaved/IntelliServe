//Middleware to check userId and has Premium plan
import { clerkClient, requireAuth } from '@clerk/express';

export const auth = async (req, res, next) => {
    try
    {
        const {userId, has } = await req.auth();
        const hasPremiumPlan = await has({plan: 'premium'});

        const user = await clerkClient.users.getUser(userId);

        if(!hasPremiumPlan && user.privateMetadata.free_usage){
            req.free_usage = user.privateMetadata.free_usage;
        }
        else{
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: 0
                }
            });
            req.free_usage = 0;
        }

        req.plan = hasPremiumPlan ? 'premium' : 'free';
        req.userId = userId;
        req.user = user;
        next();
    } catch (error) {
        res.json({
            error: error.message || 'Authentication failed', success: false
        });
        console.error('Authentication error:', error);
    }
}