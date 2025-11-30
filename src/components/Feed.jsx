import { Bookmark, BookmarkBorder, ExpandMore, Favorite, FavoriteBorder, MoreVert, Share } from '@mui/icons-material'
import { Avatar, Box, Card, CardActions, CardContent, CardHeader, CardMedia, Checkbox, Collapse, IconButton, Typography } from '@mui/material'
import { red } from '@mui/material/colors'
import React from 'react'
import Posts from './Posts'

const Feed = () =>{
    return (
        <Box  flex={4} p={2}>Feed
       
        <Posts/>
        <Posts/>
        <Posts/>
        <Posts/>
        <Posts/>
        <Posts/>

        </Box>
    )
}

export default Feed