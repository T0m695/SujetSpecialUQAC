const express = require('express')
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    res.json(user)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.put('/role/:id', auth, role('admin'), async (req, res) => {
  try {
    const { role } = req.body

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password')

    res.json(updatedUser)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email })

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const resetToken = crypto.randomBytes(32).toString('hex')

    user.resetToken = resetToken
    await user.save()

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: 'Password Reset',
      text: `${process.env.CLIENT_URL}/reset/${resetToken}`
    })

    res.json({ message: 'Reset email sent' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/reset-password/:token', async (req, res) => {
  try {
    const user = await User.findOne({ resetToken: req.params.token })

    if (!user) {
      return res.status(400).json({ message: 'Invalid token' })
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10)

    user.password = hashedPassword
    user.resetToken = ''

    await user.save()

    res.json({ message: 'Password updated' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router