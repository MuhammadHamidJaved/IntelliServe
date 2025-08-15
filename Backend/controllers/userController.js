import sql from "../configs/db.js"

export const getUserCreations = async (req, res)=>{
    try{
        const { userId } = req.auth()

        const creations = await sql`Select * From creations where user_id = ${userId} ORDER BY created_at DESC`;

        res.json({ success: true, creations });
    } catch (error) {
        console.error('Error fetching user creations:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch user creations' });
    }
}

export const getPublishedCreations = async (req, res)=>{
    try{

        const creations = await sql`Select * From creations where publish = true ORDER BY created_at DESC`;

        res.json({ success: true, creations });
    } catch (error) {
        console.error('Error fetching user creations:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch user creations' });
    }
}

export const ToggleLikeCreation = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { id } = req.body;

        console.log('Toggle like request - User:', userId, 'Creation ID:', id);

        if (!id) {
            return res.status(400).json({ success: false, message: "Creation ID is required" });
        }

        const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`;

        if (!creation) {
            return res.status(404).json({ success: false, message: "Creation not found" });
        }

        console.log('Current creation likes:', creation.likes);

        const currentLikes = creation.likes || []; // Handle null/undefined likes
        const userIdStr = userId.toString();
        let updatedLikes, message;

        if (currentLikes.includes(userIdStr)) {
            // Remove like
            updatedLikes = currentLikes.filter((user) => user !== userIdStr);
            message = 'Creation Unliked';
        } else {
            // Add like
            updatedLikes = [...currentLikes, userIdStr];
            message = 'Creation Liked';
        }

        console.log('Updated likes array:', updatedLikes);

        // Update the creation with new likes array
        await sql`UPDATE creations SET likes = ${updatedLikes} WHERE id = ${id}`;

        console.log('Like toggle successful:', message);

        res.json({ success: true, message });
    } catch (error) {
        console.error('Error toggling like status:', error);
        res.status(500).json({ success: false, error: 'Failed to toggle like status' });
    }
}

