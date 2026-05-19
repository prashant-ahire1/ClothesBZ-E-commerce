import React from 'react'

const UserList = () => {
  return (
       <List>
            <Datagrid>
                <TextField disabled source='id'/>
                <ImageField source='email'/>
                <ImageField source='firstName'/>
                <ImageField source='lastName'/>
                
                
            </Datagrid>
        </List>
  )
}

export default UserList